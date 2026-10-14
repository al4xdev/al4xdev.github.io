import copy
import hashlib
import json
import os
import subprocess
import sys
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
from unittest.mock import patch

import pytest

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
import server  # noqa: E402

FIXTURE = server.ROOT / "tests/fixtures/cv-content.json"


@pytest.fixture
def content():
    return json.loads(FIXTURE.read_text())


@pytest.fixture
def editor(tmp_path, content):
    (tmp_path / "cv").mkdir()
    path = tmp_path / "cv/content.js"
    path.write_text("window.CV_CONTENT = Object.freeze(" + json.dumps(content) + ");\n")
    return server.Editor(tmp_path)


def test_fixture_valid_and_schema_exact(content):
    assert server.validate(content)["valid"]
    content["en"]["unexpected"] = "private value must not appear in diagnostics"
    result = server.validate(content)
    assert not result["valid"]
    assert "private value" not in json.dumps(result)


def test_validation_alignment_types_and_limits(content):
    invalid = copy.deepcopy(content)
    invalid["pt-BR"]["experience"].pop()
    assert not server.validate(invalid)["valid"]
    invalid = copy.deepcopy(content)
    invalid["en"]["role"] = 42
    assert not server.validate(invalid)["valid"]
    invalid = copy.deepcopy(content)
    invalid["en"]["role"] = "x" * 512001
    assert not server.validate(invalid)["valid"]
    assert len(server.validate({str(i): i for i in range(100)})["errors"]) <= 20


@pytest.mark.parametrize("url", [
    "http://example.com", "https://localhost", "https://127.0.0.1", "https://[::1]",
    "https://10.0.0.1", "https://user:pass@example.com", "https://example.local",
    "https://example.com:123", "https://example.com\\@localhost", "https://%31%32%37.0.0.1",
])
def test_private_and_non_https_urls_rejected(content, url):
    content["en"]["portfolioLink"]["url"] = url
    assert not server.validate(content)["valid"]


def test_read_write_roundtrip_atomic_revision_and_mode(editor, content):
    before = editor.read()
    editor.path.chmod(0o640)
    content["en"]["role"] = "Updated fixture role"
    result = editor.write(content, before["revision"], True)
    assert result["publishable"] is False
    assert editor.read()["content"] == content
    assert result["revision"] == editor.read()["revision"]
    assert editor.path.stat().st_mode & 0o777 == 0o640
    assert editor.path.read_text().startswith("/* Bilingual public CV data;")
    assert "window.CV_CONTENT = Object.freeze(" in editor.path.read_text()
    assert list(editor.path.parent.iterdir()) == [editor.path]
    with pytest.raises(ValueError, match="conflict"):
        editor.write(content, before["revision"], True)


def test_simultaneous_updates_allow_only_one_revision(editor, content):
    revision = editor.read()["revision"]

    def update():
        try:
            editor.write(copy.deepcopy(content), revision, True)
            return "written"
        except ValueError as error:
            assert "conflict" in str(error)
            return "conflict"

    with ThreadPoolExecutor(max_workers=2) as workers:
        outcomes = list(workers.map(lambda _: update(), range(2)))
    assert sorted(outcomes) == ["conflict", "written"]
    assert editor.read()["content"] == content


def test_reject_unapproved_invalid_and_stale_updates(editor, content):
    before = editor.source()
    revision = editor.read()["revision"]
    with pytest.raises(ValueError, match="explicit"):
        editor.write(content, revision, False)
    with pytest.raises(ValueError, match="revision"):
        editor.write(content, "../content.js", True)
    content["en"]["extra"] = "not allowed"
    with pytest.raises(ValueError, match="validation"):
        editor.write(content, revision, True)
    assert editor.source() == before


def test_atomic_failure_preserves_original_and_cleans_temp(editor, content):
    before = editor.source()
    with patch.object(server.os, "replace", side_effect=OSError("simulated failure")):
        with pytest.raises(OSError):
            editor.write(content, editor.read()["revision"], True)
    assert editor.source() == before
    assert list(editor.path.parent.iterdir()) == [editor.path]


def test_external_edit_before_replace_detected(editor, content):
    revision = editor.read()["revision"]
    original_source = editor.source
    calls = 0

    def source():
        nonlocal calls
        calls += 1
        if calls == 2:
            editor.path.write_text("external change")
        return original_source()

    with patch.object(editor, "source", side_effect=source):
        with pytest.raises(ValueError, match="conflict"):
            editor.write(content, revision, True)
    assert editor.path.read_text() == "external change"
    assert list(editor.path.parent.iterdir()) == [editor.path]


def test_symlink_and_parent_escape_blocked(editor, tmp_path):
    target = tmp_path / "other.js"
    target.write_text("not CV")
    editor.path.unlink()
    editor.path.symlink_to(target)
    with pytest.raises(ValueError, match="symlink"):
        editor.read()
    other = tmp_path / "other"
    other.mkdir()
    root = tmp_path / "root"
    root.mkdir()
    (root / "cv").symlink_to(other, target_is_directory=True)
    with pytest.raises(ValueError, match="escape"):
        server.Editor(root).read()


@pytest.mark.parametrize("source", [
    "window.CV_CONTENT = Object.freeze({en: (() => { throw new Error('executed'); })()});",
    "window.CV_CONTENT = Object.freeze({get en() { return 'executed'; }});",
    "window.CV_CONTENT = Object.freeze({en: 'a', en: 'b'});",
    "window.CV_CONTENT = Object.freeze({...{en: 'x'}});",
    "window.CV_CONTENT = Object.freeze({en: 'x'}); process.exit(0);",
    "window.CV_CONTENT = Object.freeze({__proto__: {en: 'x'}});",
])
def test_literal_parser_rejects_code_without_execution(editor, source):
    editor.path.write_text(source)
    with pytest.raises(ValueError, match="command failed"):
        editor.read()


def test_export_mock_uses_fixed_cli_private_tmp_and_requires_inspection(editor):
    before = editor.source()
    captured = []

    def run(args, cwd, timeout):
        captured.append(args)
        output = Path(args[-1])
        assert output.parent.parent == Path("/tmp")
        assert output.parent.stat().st_mode & 0o777 == 0o700
        return json.dumps({"language": "en", "pdf": str(output), "pages": 1, "format": "A4",
                           "previews": [str(output.with_name("cv-en-preview-1.png"))]}).encode()

    with patch.object(server, "run_fixed", side_effect=run), patch.object(
        editor, "read", return_value={"revision": hashlib.sha256(before).hexdigest()}
    ):
        result = editor.export("en", True)
    assert captured[0][:4] == ["node", str(editor.root / "tools/export-cv.mjs"), "--lang", "en"]
    assert result["publishable"] is False
    assert result["visual_inspection_required"] is True
    assert editor.source() == before
    os.rmdir(Path(result["pdf"]).parent)


def test_export_invalid_intent_locale_and_artifact_contract(editor):
    with pytest.raises(ValueError, match="explicit"):
        editor.export("en", False)
    with pytest.raises(ValueError, match="Language"):
        editor.export("../../outside", True)
    # Mock the CLI: no browser, PDF, or personal CV export occurs.
    with patch.object(server, "run_fixed", return_value=b'{"pdf":"/etc/out.pdf"}'), patch.object(
        editor, "read", return_value={"revision": "a" * 64}
    ):
        with pytest.raises(ValueError, match="artifact"):
            editor.export("en", True)


def test_fixed_command_errors_are_bounded():
    with patch.object(subprocess, "run", side_effect=subprocess.TimeoutExpired("node", 1)):
        with pytest.raises(ValueError, match="timed out"):
            server.run_fixed(["node"], server.ROOT)

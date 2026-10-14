# Edit the portfolio CV

This documentation replaces the former repository `cv-editor` skill. Work from the repository
root and obey `cv/AGENTS.md`. The editor is objective tooling, not a source of career facts.

## Workflow

1. Read `cv/content.js` using `read_cv` and [the field reference](cv-fields.md).
2. Classify every requested value as verified, explicitly placeholder, or missing. Never invent a
   missing employer, date, credential, contact, proficiency, or metric. Keep source verification
   separate from publication; the public editor has no access to a private career archive.
3. Update only `cv/content.js` unless the user explicitly requests layout, rendering, or integration
   changes. `write_cv` accepts complete bilingual content, the exact `read_cv` revision, and an
   explicit-user-request attestation. It cannot authenticate intent: callers must not set that flag
   without a direct user request to update the public CV. It never changes mentors.
4. Keep the `en` and `pt-BR` object shapes identical. Preserve meaning and array order across
   translations. Use `inspect_cv_schema` and `validate_cv` before writing. Schema validation does
   not verify facts, translations, link ownership or actual public reachability.
5. Run `npm run test:unit`.
6. Export each changed language with `export_cv` on explicit user intent, or the existing CLI:

   ```fish
   npm run cv:export -- --lang en
   npm run cv:export -- --lang pt-BR
   ```

7. Inspect the JSON result and open **every** reported `/tmp/*-preview-*.png`. Confirm the generated
   PDF is one or two A4 pages, readable, unclipped, and with no entry split across the page break.
   If previews are unavailable, install/check `pdftoppm` and repeat the requested export; do not
   claim a publishable result without visual evidence. MCP exports always report `publishable: false`
   and `visual_inspection_required: true`; successful command execution is not visual approval.
8. Run `npm test` before declaring a publishable edit complete. Report unresolved fields rather
   than filling them by inference. MCP does not publish or stage/commit changes.

## Boundaries

- Keep exports below `/tmp`; the command rejects repository destinations. MCP creates a unique,
  private `/tmp/portfolio-cv-export-*` directory and accepts no output path or executable input.
- Keep unresolved verification status in `footnote`; the renderer intentionally omits a prominent
  status banner. Preserve confidentiality boundaries.
- Keep links HTTPS and public, with no credentials or private/local address literals. Domain checks
  are syntactic and do not perform DNS/network verification. Do not add display markup to values.
- Do not edit parent `index.html`, `app.js`, `styles.css`, or any integration protocol for content work.
- Mentor replacements require an explicit user request and the separate `mentors/AGENTS.md` contract;
  this server does not provide a mentor writer.
- Writes validate the full content, lock cooperating MCP processes, check the source SHA-256 before
  replacement, fsync a same-directory temporary file, and atomically replace it. A stale revision
  fails. Re-read and reconcile; never silently retry with a newer revision. External editors do not
  honor the MCP lock and must not write concurrently.
- Source reading uses a literal-only JavaScript AST parser, not evaluation. The exact public export
  remains `window.CV_CONTENT = Object.freeze({en: ..., "pt-BR": ...});`.
- Never publish/export the real personal CV as a test. Use synthetic fixtures, temporary repositories,
  or mocks. Protocol smoke reads existing public content without printing it.

## Native DSH activation and maintenance

`.agents/mcp.json` registers `portfolio-cv` using the official Python MCP SDK with stdio. A new or
resumed DSH session in this checkout discovers it automatically. Tooling dependencies live only in
`tools/cv-mcp/.venv`, with a committed uv lock; Acorn is an explicit Node development-only
parser dependency. The static website gains no runtime dependencies. DSH permits 240 seconds per
tool call; the export subprocess deadline is 180 seconds.
Requirements: `uv`, Python 3.11+, Node (project engine), installed Node dev dependencies, and Chromium
plus `pdftoppm` for requested exports. Setup and checks:

```fish
uv sync --project tools/cv-mcp --locked
uv run --project tools/cv-mcp --locked pytest
uv run --project tools/cv-mcp --locked ruff check tools/cv-mcp
npm test
```

Tools: `read_cv`, `inspect_cv_schema`, `validate_cv`, `write_cv`, `export_cv`.
Resources: `cv://workflow` (this file), `cv://fields`, `cv://schema`.
No arbitrary shell, code execution, path parameters, private-archive search, deployment, or automatic
visual approval is exposed. Export failures can leave diagnostic artifacts in their private `/tmp`
directory; successful artifacts also stay there for inspection. Error diagnostics are bounded and
omit draft values. The former display metadata is now simply “Edit portfolio CV”: safely update and
export the isolated bilingual CV using verified facts, with A4 PDFs confined to `/tmp`.

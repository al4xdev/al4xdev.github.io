"""Official SDK stdio smoke: read existing public data without printing or exporting it."""
import asyncio
import json
from pathlib import Path

from mcp import ClientSession, StdioServerParameters
from mcp.client.stdio import stdio_client

ROOT = Path(__file__).resolve().parents[3]


def test_official_sdk_stdio_read_only_smoke():
    async def smoke():
        registration = json.loads((ROOT / ".agents/mcp.json").read_text())["mcpServers"]["portfolio-cv"]
        params = StdioServerParameters(command=registration["command"],
                                       args=registration["args"], cwd=str(ROOT))
        async with stdio_client(params) as (read, write):
            async with ClientSession(read, write) as session:
                initialization = await session.initialize()
                assert initialization.serverInfo.name == "portfolio-cv"
                tools = (await session.list_tools()).tools
                assert {tool.name for tool in tools} == {
                    "read_cv", "inspect_cv_schema", "validate_cv", "write_cv", "export_cv"
                }
                resources = (await session.list_resources()).resources
                assert {str(resource.uri) for resource in resources} == {
                    "cv://workflow", "cv://fields", "cv://schema"
                }
                for uri in ("cv://workflow", "cv://fields", "cv://schema"):
                    assert (await session.read_resource(uri)).contents
                result = await session.call_tool("read_cv", {})
                assert not result.isError
                # Deliberately assert only counts/hash properties; never dump CV data.
                data = json.loads(result.content[0].text)
                assert set(data["content"]) == {"en", "pt-BR"}
                assert len(data["revision"]) == 64
                validation = await session.call_tool("validate_cv", {"content": data["content"]})
                assert not validation.isError
                assert json.loads(validation.content[0].text)["valid"]
                rejection = await session.call_tool("write_cv", {
                    "content": {}, "expected_revision": "a" * 64, "explicit_user_request": False
                })
                assert rejection.isError
                assert len(rejection.content[0].text) < 500
    asyncio.run(smoke())

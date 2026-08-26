// Entry point: runs the faceless MCP stdio server from the vendored faceless-cli.
// FACELESS_API_KEY arrives via the manifest's user_config -> mcp_config env mapping.
import("faceless-cli/src/mcp/stdio.mjs")
  .then(({ runMcpServer }) => runMcpServer())
  .catch((err) => {
    console.error("faceless MCP server failed to start:", err?.message || err);
    process.exit(1);
  });

# Setup and verification

This standalone skill does not install an MCP service. The upstream implementation uses stdio for local clients and supports streamable HTTP for remote hosting. It is an unofficial read-only service. Inspect the upstream source and dependency versions before executing; pin a reviewed release or commit for production. Obtain authorization before changing client configurations or installing packages.

Upstream: https://github.com/msmahdinejad/iran-bourse-mcp
Install docs: https://github.com/msmahdinejad/iran-bourse-mcp/blob/main/docs/llms-install.md
Tool schemas: https://github.com/msmahdinejad/iran-bourse-mcp/blob/main/docs/TOOLS.md

## Codex / Windows
With `uv` installed and `uvx` on PATH, the repository documents `uvx iran-bourse-mcp doctor` and `codex mcp add iran-bourse -- uvx iran-bourse-mcp`. Its README also lists publishing to PyPI on the roadmap; if the package is unavailable, use a reviewed Git revision as the source, e.g. `uvx --from git+https://github.com/msmahdinejad/iran-bourse-mcp@<reviewed-commit> iran-bourse-mcp doctor`. Replace the placeholder with a real reviewed commit. Do not claim either command works until tested.

Before adding the MCP server, run a security precheck if available (`npx -y policylayer precheck iran-bourse-mcp --json --rules`); review the result and obtain any required approval. No security precheck has been performed by the author of this skill package.

For BabiMind, the skill is stored at `.agents/skills/iran-bourse-analysis` in the project repository. Reload the client, discover tools, then test market_status and quote(symbol=فولاد). Verify time, units and reachability rather than merely checking tool names.

## Remote ChatGPT
A GitHub URL is not a remote MCP endpoint. If a supported ChatGPT client needs remote MCP access, deploy on a trusted host with connectivity to TSETMC/Codal (often an Iranian IP). Use HTTPS and a supported authentication layer; the upstream service has no built-in authentication. Do not expose an unauthenticated service to the public internet. Confirm actual endpoint and client support before registration. A skill alone does not establish a connection.

## Known limitations
Foreign IP access can fail. The CLI `doctor` checks source connectivity. Keep stale data labeled. Do not bypass service restrictions or send credentials to untrusted proxies. Tool schemas and endpoints may change. The skill was authored from public documentation, not validated against live exchange data.

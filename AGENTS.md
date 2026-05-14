<!-- WACHT BENCH START -->
## Wacht Bench

This project is configured for AI-assisted Wacht development.

**Use the Wacht Bench CLI (`wacht`) for anything that touches Wacht state.** Don't write one-off scripts to call the Machine API — run a CLI command. Don't ask the user to click through the console for things the CLI can do.

- Detected project shape: `Next.js`.
- Suggested Wacht skills for this project: `wacht, wacht-setup, wacht-nextjs-patterns`.
- Active skill router: `wacht` (always start there). For CLI work specifically, use the `wacht-bench-cli` skill.
- Before coding Wacht behavior, consult Wacht Docs MCP at `https://wacht.dev/docs/mcp`.
- Install or update skills with `npx skills add wacht-platform/bench`.

### Default CLI workflow

| Need | Command |
| --- | --- |
| Sign in / check session | `wacht login` · `wacht auth status` |
| Switch deployment | `wacht deployments select` · `wacht deployments current` |
| Manage users | `wacht users list` · `wacht users get <id>` · `wacht users create --field …` |
| Manage orgs / workspaces | `wacht orgs list` · `wacht workspaces list --org <id>` |
| Pull / diff / apply config | `wacht config pull` · `wacht config diff` · `wacht config apply --yes` |
| Discover any Machine API operation | `wacht api ls --search <text>` · `wacht api describe <op>` · `wacht api call <op>` |

Always pass `--json` and `--no-interactive` when running commands inside an agent loop. Confirm the active deployment with `wacht deployments current` before any deployment-scoped change. Production config applies require `--production --confirm <deployment_id> --yes`.

<!-- WACHT BENCH END -->

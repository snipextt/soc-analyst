# Wacht Bootstrap

## Project

- Detected frameworks: Next.js
- Package manager: unknown
- Suggested skills: wacht, wacht-setup, wacht-nextjs-patterns

## Active Deployment

- Active project: Channeled (62009388159789520)
- Active deployment: staging (62009388394670544)
- Backend host: ngkm9lwrouoai7w1.fapi.trywacht.xyz
- Frontend host: ngkm9lwrouoai7w1.accounts.trywacht.xyz

## Checklist

- Review `.wacht/templates/nextjs/wacht-provider.tsx` as a provider reference only.
- Review `.wacht/templates/nextjs/middleware.ts` as a protected-route reference only.
- Use `wacht-nextjs-patterns` and Wacht Docs MCP before making app edits.
- Let the assistant adapt the template to the existing layout, route groups, and Next.js version.
- Keep publishable/frontend values separate from server-only secrets.

## Templates

Bench writes framework starter templates under `.wacht/templates`. These files are not integrated into the app automatically. Use the suggested Wacht skills and Docs MCP to adapt them to the existing project structure.

## Useful Commands

```bash
npx skills add wacht-platform/bench
wacht login
wacht deployments select
wacht deployments current
wacht api ls --search users
wacht api describe createUser
wacht api call createUser --body '{"email_address":"person@example.com"}'
```

## API Discovery

Bench reads the Wacht Platform OpenAPI schema from:

```text
https://wacht.dev/docs/openapi/platform-api.json
```

Schema cache TTL is 24 hours. Refresh it with:

```bash
wacht api schema refresh
```

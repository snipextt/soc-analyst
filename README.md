# SOC Analyst Agent

A Next.js 16 app bootstrapped with Wacht auth and wired to a hosted Wacht SOC analyst agent.

## What's included

- `proxy.ts` — `wachtMiddleware` with `/account(.*)` and `/soc(.*)` protected for Next.js 16
- `app/layout.tsx` — `DeploymentProvider` + `DeploymentInitialized`
- `app/page.tsx` — `SignedIn` / `SignedOut` controls, hosted sign-in
- `app/soc/page.tsx` — authenticated SOC analyst workspace
- `app/api/agent-session/route.ts` — creates a user-scoped actor and hosted agent session ticket
- `app/account/page.tsx` — server component reading auth via `auth(await headers())`
- `app/api/me/route.ts` — route handler using `requireAuth()`
- `scripts/wacht/soc-agent.json` — deployment payload for the SOC analyst agent defaults

## Quick start

```bash
pnpm install
pnpm dlx @wacht/bench auth status
pnpm dlx @wacht/bench deployments current
pnpm dev
```

The active deployment checked during bootstrap was staging deployment `62009388394670544` for project `Channeled`.
The SOC analyst agent is `70674785595558539`.

Open http://localhost:3000, sign in, then go to `/soc`.

## Wacht Bench

This project was bootstrapped from the Wacht Next.js starter:

```bash
pnpm dlx @wacht/bench init --starter nextjs --target .wacht-nextjs-starter
```

The installed Bench version does not expose `env pull` in `--help`; if your local CLI has it, prefer:

```bash
pnpm dlx @wacht/bench env pull
```

Otherwise use deployment credentials from the Wacht console or Machine API and keep them in `.env.local`.
This app also needs `WACHT_BACKEND_API_URL` for server-side agent session ticket calls.

## Docs

- [Quickstart](https://wacht.dev/docs/sdks/nextjs/quickstart)
- [Middleware](https://wacht.dev/docs/sdks/nextjs/middleware)
- [Server-side auth](https://wacht.dev/docs/sdks/nextjs/server-side)

# Wacht Notes

## Backend API Base URL

`@wacht/backend` should use:

```bash
WACHT_BACKEND_API_URL=https://api.wacht.dev
```

Do not point `WACHT_BACKEND_API_URL` at the deployment backend/frontend host such as `*.fapi.trywacht.xyz`. With that host, actor and session-ticket endpoints returned `404 Resource does not exist`.

Observed after correction on 2026-05-14:

- `GET https://api.wacht.dev/ai/actors/lookup?...` returns `200 { "actor": null }` for a missing actor.
- `POST https://api.wacht.dev/ai/actors` creates actors.
- `POST https://api.wacht.dev/session/tickets` creates agent access tickets.

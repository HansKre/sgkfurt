# Segler-Gemeinschaft Kirchentellinsfurt – Website

Neue Website für [sgkfurt.de](https://www.sgkfurt.de): TanStack Start (SSR) + Sanity Studio.

| Ordner     | Inhalt                                                       |
| ---------- | ------------------------------------------------------------ |
| `apps/web` | Website (React 19, TanStack Start/Router/Query, Tailwind v4) |
| `studio`   | Sanity Studio – Inhalte für den Vorstand                     |
| `scripts`  | Migration der alten Seite nach Sanity                        |
| `docs`     | [Betrieb & Deployment](docs/deployment.md)                   |

```sh
pnpm install
pnpm dev          # http://localhost:3000 – ohne Sanity-Projekt mit Beispieldaten
pnpm dev:studio   # http://localhost:3333
pnpm lint && pnpm typecheck && pnpm test && pnpm test:e2e
```

Styleguide mit Farben, Typografie und Komponenten: `/styleguide` (nicht indexiert).

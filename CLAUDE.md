# CLAUDE.md – sgkfurt

Extends `../CLAUDE.md` (tech stack, code rules). This file covers **operations**.

## Principle: do it yourself

The user is logged in to the **Netlify CLI**, **Sanity CLI** and **GitHub CLI**. Carry out
tasks yourself (setup, deploys, env vars, webhooks, CORS, invites, commits, PRs, CI fixes).
Never hand instructions or click paths back to the user.

- Steps in `docs/deployment.md` and `README.md` describe the web UI: always use the CLI
  equivalent below.
- Check state first: `gh auth status`, `netlify status` (in `apps/web`),
  `pnpm --filter studio exec sanity projects list`.
- User-facing docs (README, `docs/`) stay in German; reply to the user in their language.

## Permissions

Allowed without asking: everything non-destructive (setting env vars, deploys, studio deploy,
CORS, webhooks, invites, branches, commits, push, PRs, CI fixes).

**Ask first** before:

- Deleting anything (sites, datasets, documents, env vars, webhooks, branches, members)
- `datasets import --replace` (overwrites documents edited in the studio)
- Rolling back / restoring a deploy or backup
- Domain and DNS changes
- Force-push, merging into `main` without green CI

## Sanity

No global CLI: always `pnpm --filter studio exec sanity …` from the repo root (or
`pnpm exec sanity …` inside `studio/`). Project ID and dataset come from `studio/sanity.cli.ts`.

| Task                | Command                                                                                                                              |
| ------------------- | ------------------------------------------------------------------------------------------------------------------------------------ |
| Projects / datasets | `projects list`, `datasets list`, `datasets create <name>`                                                                           |
| Deploy studio       | `deploy` (hostname `sgkfurt`, `appId` in `sanity.cli.ts`)                                                                            |
| CORS                | `cors list`, `cors add http://localhost:3333 --credentials`                                                                          |
| Members             | `users list`, `users invite <mail> --role administrator` (Free plan from 2027-01-22: only administrator/viewer; editor needs Growth) |
| Webhooks            | `hooks list`, `hooks create` (target: Netlify build hook), `hooks logs`                                                              |
| Documents           | `documents query '<GROQ>'`, `documents get <id>`, `documents create`, `documents validate`                                           |
| Backup              | `datasets export production <file>.tar.gz`                                                                                           |
| Types               | after schema changes: `pnpm typegen` (repo root)                                                                                     |

**No silent fallbacks.** Everything visitors see (texts, images, addresses, recipients) comes
from Sanity and is visible there. Never add a hard-coded default in the web code (`?? 'text'`,
`/public/*.jpg` as substitute image) for a value that could be maintained in the studio. Instead:
mark the field `required()` in the schema, set the current value in Sanity, and render nothing
(or throw for server logic) when it is missing. Static assets in `apps/web/public` only for
branding/technical files (logo, favicon, OG default). Unclear cases: ask the user.

The legacy migration is finished and its script removed (restorable from commit `6b8ed4b`).
Never re-import legacy data: it would overwrite content maintained in the studio.

`hooks create` may be interactive. If it blocks, create the hook via the Sanity API
(`https://api.sanity.io/v2021-10-04/hooks/projects/<id>`) using the token from
`sanity debug --secrets`. Never print the token.

## Netlify

Site `sgkfurt` (ID `f9f8fde5-a6f1-4f51-bdef-db4866f23dee`, https://sgkfurt.netlify.app) is
linked in `apps/web/.netlify/state.json` (gitignored). Run `netlify …` **inside `apps/web`**:
from the repo root the CLI prompts interactively for the monorepo package (otherwise pass
`--filter web`). Config: `apps/web/netlify.toml`.

| Task          | Command                                                                                                 |
| ------------- | ------------------------------------------------------------------------------------------------------- |
| Status / link | `netlify status`, `netlify sites:list --json`, `netlify link --id <id>`                                 |
| Env vars      | `netlify env:list`, `netlify env:set KEY VALUE --context production --scope builds functions runtime`   |
| Secret env    | `netlify env:set RESEND_API_KEY <value> --secret --scope functions`                                     |
| Deploys       | `netlify api listSiteDeploys --data '{"site_id":"<id>"}'`                                               |
| Manual deploy | `netlify deploy --build --prod` (only if the Git deploy doesn't fire)                                   |
| Build hook    | `netlify api createSiteBuildHook --data '{"site_id":"<id>","body":{"title":"sanity","branch":"main"}}'` |
| Logs          | `netlify logs --source functions`, `netlify logs --source deploy`, `-f` to stream                       |

Env vars and scopes: table in `docs/deployment.md` §3. Redeploy after env changes (push to
`main` or `netlify api createSiteBuild`).

Code releases go through Git: push to `main` → Netlify builds automatically.

## GitHub

Workflow for code changes:

1. Branch off `main` (`git switch -c <type>/<short>`)
2. Commit (Conventional Commits, as in `git log`), push
3. `gh pr create --fill`
4. `gh pr checks --watch`; on failure `gh run view --log-failed`, fix it, push again
5. Merge (`gh pr merge --squash --delete-branch`) only with green CI

Locally before pushing: `pnpm format:check && pnpm lint && pnpm typecheck && pnpm test`.

Git remote access goes over **HTTPS with the GitHub CLI login**, not SSH (no SSH key available,
`git push` via `git@github.com` fails with `Permission denied (publickey)`). Push and fetch like
this:

```sh
git -c credential.helper= -c credential.helper='!gh auth git-credential' \
  push https://github.com/HansKre/sgkfurt.git <branch>
```

Same pattern for `fetch`/`pull`. `gh` commands themselves already use HTTPS.

## Responsiveness

Correct, polished responsiveness is a top priority: most visitors use phones. Every UI change
must be verified on mobile before committing.

- Check with Playwright MCP against the local dev server on **iPhone SE (375×667)**,
  **iPhone Pro (393×852)** and **iPhone Pro Max (430×932)**, plus one desktop width.
- No horizontal page scrolling or overflow: `document.documentElement.scrollWidth` must equal the
  viewport width on every route. Note: `overflow-hidden` containers clip silently, so also check
  screenshots.
- Grids: always set a mobile base (`grid-cols-1`), otherwise `1fr` tracks grow with wide content
  (e.g. long `<select>` options).
- Long German words: headings wrap/hyphenate (global `hyphens: auto`); keep brand names and the
  wordmark unhyphenated (`hyphens-manual`, smaller mobile font size instead).
- Touch targets ≥ 44px for buttons and nav, ≥ 24px for text links; no colliding elements in the
  header.
- Readability: body text ≥ 16px (`text-sm` only for meta info), no orphaned single words in short lines (`text-pretty`),
  keep values like times together (`whitespace-nowrap`, `\u00a0`).
- Overlays (mobile menu, lightbox) lock page scroll and close on Escape/backdrop.

## Not possible via CLI → ask the user

Only involve the user here; never guess values:

- **Resend**: API key, DNS records (SPF/DKIM/DMARC)
- **Umami**: website ID
- **DNS at the external provider** (`www` CNAME, apex A record)

Then set the values yourself via `netlify env:set` and redeploy.

## Secrets

- Never print keys/tokens in chat, never commit them, never write them to logs.
- Don't read `.env*` files.

## Verify

Check the result after every action, e.g. `netlify env:list`, `netlify api listSiteDeploys`,
`curl -sI https://www.sgkfurt.de`, `sanity cors list`, `sanity hooks list`, `gh pr checks`.

## Reporting

Extremely concise: what was done, result, open items.

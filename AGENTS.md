# nilsh.ch

Personal website of Nils Hindermann. Next.js App Router, Tailwind CSS v4, daisyUI and shadcn/ui, deployed to Cloudflare Workers via OpenNext.

Prioritize readability over cleverness. Ask before making architectural changes.

## Commands

Use pnpm, never npm or yarn. There is no test suite; verify changes with lint and build.

```bash
pnpm dev                                   # Dev server
pnpm lint                                  # ESLint with auto-fix
pnpm exec prettier --write <changed files> # Format
pnpm build                                 # Next.js build, includes the type check
pnpm cf-build                              # Cloudflare bundle
```

- On Windows, `pnpm prettier-check` flags nearly every file because of CRLF. Add `--end-of-line auto` to see real issues.
- On Windows, `pnpm cf-build` fails with a symlink `EPERM` unless Developer Mode is on. Use WSL instead.
- Only deploy (`cf-deploy`, `cf-deploy-preview`) when explicitly asked.

## Dependencies

- `package.json` declares major versions only (`^16`). Do not put minor or patch versions there.
- Fix vulnerable transitive dependencies with `overrides` in `pnpm-workspace.yaml`, scoped to a major version (`"js-yaml@^4": "^4.3.2"`). Check with `pnpm audit`.

## Redesign: daisyUI to shadcn/ui

Pages move one by one from daisyUI (`app/(legacy)`) to shadcn/ui (`app/(default)`).

- Move a page's folder to `app/(default)` when redesigning it. Do not use daisyUI classes there.
- Add components with `pnpm dlx shadcn@latest add <name>`, never `shadcn init`; it would overwrite the daisyUI colors.
- The navbar and footer are already redesigned and shared by both route groups.
- Design tokens are in `app/shadcn.css`, scoped to `data-ui="shadcn"`. The redesign is always dark.
- `app/(legacy)/legacy.module.css` does not apply to redesigned pages.

## Conventions

- All visible text and metadata is in German with Swiss spelling: `ss`, never `ß`. Code and comments are in English.
- Use `@/components/link` for all links, not `next/link` or `<a>`. It opens external links in a new tab.
- On pages in `app/(legacy)`, style with Tailwind and daisyUI classes. `forest` is the only daisyUI theme.
- Do not add a theme switcher or your own `dark:` variants.
- On pages in `app/(legacy)`, base styles for headings and links come from `app/(legacy)/legacy.module.css`. Do not restyle them per page.
- Import date helpers from `@/lib/events`; it registers the dayjs plugins and the German locale.
- Give functions explicit return types.

## Adding content

- **Link on the landing page:** add it to `data/destinations.ts`.
- **Page:** goes in `app/(default)`. Add its route to `staticRoutes` in `app/sitemap.ts`, and to `components/navbar.tsx` if it belongs in the navigation.
- **Page hidden from search engines:** goes in `app/(special)`, which sets `noindex`. Leave it out of the sitemap.
- **Game:** also add it to `app/(legacy)/games/page.tsx` and its slug to `data/breadcrumb_slugs.ts`. Use `GameTabs` in its `layout.tsx`.
- **Countdown event:** add it to `app/(legacy)/countdown/events.ts`; the sitemap picks it up. Year `0000` means it repeats every year.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

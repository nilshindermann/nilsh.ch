# nilsh.ch

Personal website of Nils Hindermann. Next.js App Router, Tailwind CSS v4 and shadcn/ui, deployed to Cloudflare Workers via OpenNext.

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

## Design

- The design is based on orienteering maps: contour lines, control circles and green on a dark background. The website is always dark.
- Design tokens are in `app/globals.css`. Use them instead of fixed colors.
- Add components with `pnpm dlx shadcn@latest add <name>`, never `shadcn init`; it would overwrite the design tokens. Do not overwrite existing components when asked.
- Keep SVG code out of other components. Static images are `.svg` files in `app/assets`. Drawings that need design tokens, data or animations are components: logos in `components/icons`, maps in `components/maps`.
- Build maps from `ContourMap` or `MapFigure`, and use the shapes in `components/maps/symbols.tsx` and the tracks in `components/maps/tracks.ts`. Use lucide-react for all other icons.
- Show times and remaining days only with `useNow` from `@/lib/use-now`, as most pages are prerendered.

## Conventions

- All visible text and metadata is in German with Swiss spelling: `ss`, never `ß`. Code and comments are in English.
- Use `@/components/link` for all links, not `next/link` or `<a>`. It opens external links in a new tab.
- Do not add a theme switcher or your own `dark:` variants.
- Show the email and postal address only with `ContactEmail` and `PostalAddress` from `components/contact`. Never write them as plain text or pass them to client components.
- Import date helpers from `@/lib/events`; it registers the dayjs plugins and the German locale.
- Give functions explicit return types.

## Adding content

- **Link on the landing page:** add it to `data/destinations.ts`.
- **Page:** goes in `app/(default)`. Add its route to `staticRoutes` in `app/sitemap.ts`, and to `components/navbar.tsx` if it belongs in the navigation.
- **Page hidden from search engines:** goes in `app/(special)`, which sets `noindex`. Leave it out of the sitemap.
- **Game:** also add it to `data/games.ts` and its slug to `data/breadcrumb_slugs.ts`. Use `GameTabs` in its `layout.tsx`.
- **Countdown event:** add it to `data/countdown_events.ts`; the sitemap picks it up. Year `0000` means it repeats every year.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

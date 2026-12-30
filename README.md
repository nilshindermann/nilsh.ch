# nilsh.ch

Source code of [www.nilsh.ch](https://www.nilsh.ch), the personal website of Nils Hindermann.

Built with [Next.js](https://nextjs.org/) (App Router), [Tailwind CSS](https://tailwindcss.com/) and [shadcn/ui](https://ui.shadcn.com/), and deployed to [Cloudflare Workers](https://workers.cloudflare.com/) via [OpenNext](https://opennext.js.org/cloudflare).

## Getting started

You need Node.js 26 (see `.node-version`) and [pnpm](https://pnpm.io/installation).

```bash
pnpm install
pnpm dev
```

Then open [http://localhost:3000](http://localhost:3000).

## Scripts

| Command                  | Purpose                                        |
|--------------------------|------------------------------------------------|
| `pnpm dev`               | Start the development server                   |
| `pnpm build`             | Build the Next.js app, including type checking |
| `pnpm lint`              | Run ESLint with auto-fix                       |
| `pnpm prettier-write`    | Format all files                               |
| `pnpm cf-preview`        | Build and preview the Worker locally           |
| `pnpm cf-deploy`         | Build and deploy to Cloudflare                 |
| `pnpm cf-deploy-preview` | Upload the existing build as a preview version |

## Project structure

| Path          | Purpose                                 |
|---------------|-----------------------------------------|
| `app/`        | Pages, layouts, sitemap and robots.txt  |
| `components/` | Shared UI components                    |
| `data/`       | Static data for pages                   |
| `lib/`        | Date and countdown helpers              |
| `models/`     | TypeScript types                        |
| `public/`     | Static files                            |

## Deployment

Run `pnpm cf-deploy`. This requires access to the Cloudflare account; sign in with `pnpm exec wrangler login`. The Worker is configured in `wrangler.toml`.

On Windows, the Cloudflare build needs permission to create symlinks. Turn on Developer Mode or use WSL.

## Contributing

Conventions for contributors and coding agents are in [AGENTS.md](AGENTS.md). To report a vulnerability, see [SECURITY.md](SECURITY.md).

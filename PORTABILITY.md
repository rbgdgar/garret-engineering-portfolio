# Portfolio portability guide

This project is intentionally self-contained. The complete website, content, social image, downloadable resume, dependencies, and deployment configuration live in this folder.

## Preserve the original version

The first published design is preserved in Git as the annotated tag `portfolio-v1`. The NEXUS-style redesign continues on the `main` branch.

## Run locally

1. Install Node.js 22.13 or newer.
2. Copy `.env.example` to `.env` and set `SITE_URL` to the final trusted origin.
3. Run `npm ci`.
4. Run `npm run dev` for local development or `npm run build` for a production build.

## Portable container

The included `Dockerfile` builds a self-contained container. Any host that accepts Docker images and supplies an HTTP `PORT` can run it. Set `SITE_URL` to the final HTTPS address so social-preview links use the correct origin.

## Render strict zero-billing profile

The included `render.yaml` pins the service to Render's `free` compute plan. For a strict no-charge posture, deploy it in a Render workspace with no payment method. If free usage is exhausted, Render documents that the service is suspended instead of charging when no payment method is present.

Free web services can sleep after inactivity and may take about a minute to wake. This is acceptable for a zero-billing preview portfolio, but a static hosting conversion is preferable later if instant cold-start-free delivery becomes important.

## Migration targets

- Render: use `render.yaml` from a connected Git repository.
- Docker-capable host: build the included `Dockerfile`, expose the supplied `PORT`, and set `SITE_URL`.
- OpenAI Sites / Cloudflare-compatible runtime: use the existing `npm run build` output and `.openai/hosting.json`.
- Static host: after a production build is running locally on port 8787, run `npm run export:static -- <output-directory>`. Set `STATIC_EXPORT_PUBLIC_URL` when targeting an origin other than `https://rbgdgar.github.io/`. The generated directory can be published directly to GitHub Pages or another static host; no database or server-side application state is used by this portfolio.

## Before a public launch

- Replace the placeholder email, LinkedIn, GitHub, NEXUS links, Golden Leaf AI details, company URL/logo, and resume file.
- Confirm the Golden Leaf AI mission and offerings before publishing claims.
- Keep secrets out of the repository. This site does not need API keys.
- Run a production build after changing links or assets.

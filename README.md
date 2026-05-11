# cf-worker-container-static

Minimal Cloudflare Worker that forwards every request to a Docker container.
The container runs a tiny TypeScript HTTP server (Node 22 + `tsx`) that serves
a couple of static HTML pages.

This is a learning sandbox for the Cloudflare Containers + Workers integration.

## Routes

| Path        | Returns                                |
| ----------- | -------------------------------------- |
| `/`         | `pages/index.html`                     |
| `/about`    | `pages/about.html`                     |
| `/style.css`| `pages/style.css`                      |
| everything else | 404                                |

## Layout

```
src/index.ts              Worker entry (StaticContainer Durable Object)
Dockerfile                node:22-alpine + tsx
container/server.ts       Node http server
container/pages/*.html    Static pages
wrangler.jsonc            Worker config (containers, DO binding, migration)
```

## Local development

```bash
npm install
npm run typecheck         # tsc --noEmit for both Worker and container
```

To run the container itself (requires Docker):

```bash
docker build -t cf-worker-container-static .
docker run --rm -p 8080:8080 cf-worker-container-static
curl http://localhost:8080/
curl http://localhost:8080/about
```

## Deploying

### Option A — Cloudflare GitHub integration (preferred)

1. Push to GitHub.
2. Cloudflare dashboard → **Workers & Pages** → **Create application** → **Import a repository**.
3. Pick this repo. Accept the auto-detected build settings.
4. **Deploy.** The first build is slow because Cloudflare has to build the Docker image and push it to the registry.

### Option B — local `wrangler deploy`

`wrangler deploy` for containers **requires Docker running locally** — Wrangler builds the image, pushes it to Cloudflare's registry, then deploys the Worker.

```bash
npx wrangler login
npx wrangler deploy
```

If the GitHub integration build fails, falling back to a single local `wrangler deploy` will seed the image registry, after which subsequent GitHub-triggered deploys typically work.

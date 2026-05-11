import { createServer, IncomingMessage, ServerResponse } from "node:http";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

const PORT = Number(process.env.PORT ?? 8080);
const PAGES_DIR = join(import.meta.dirname, "pages");

const routes: Record<string, { file: string; contentType: string }> = {
  "/": { file: "index.html", contentType: "text/html; charset=utf-8" },
  "/about": { file: "about.html", contentType: "text/html; charset=utf-8" },
  "/style.css": { file: "style.css", contentType: "text/css; charset=utf-8" },
};

async function handle(req: IncomingMessage, res: ServerResponse): Promise<void> {
  const path = (req.url ?? "/").split("?")[0];
  const route = routes[path];

  if (!route) {
    res.writeHead(404, { "content-type": "text/plain; charset=utf-8" });
    res.end(`Not found: ${path}\n`);
    return;
  }

  try {
    const body = await readFile(join(PAGES_DIR, route.file));
    res.writeHead(200, { "content-type": route.contentType });
    res.end(body);
  } catch (err) {
    res.writeHead(500, { "content-type": "text/plain; charset=utf-8" });
    res.end(`Failed to load ${route.file}: ${(err as Error).message}\n`);
  }
}

const server = createServer((req, res) => {
  handle(req, res).catch((err) => {
    console.error("handler error", err);
    if (!res.headersSent) {
      res.writeHead(500, { "content-type": "text/plain" });
      res.end("Internal server error\n");
    }
  });
});

server.listen(PORT, () => {
  console.log(`static container listening on :${PORT}`);
});

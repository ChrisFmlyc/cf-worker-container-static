import { Container } from "@cloudflare/containers";

type Env = {
  STATIC_CONTAINER: DurableObjectNamespace<StaticContainer>;
};

export class StaticContainer extends Container<Env> {
  defaultPort = 8080;
  sleepAfter = "30s";
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const container = env.STATIC_CONTAINER.getByName("singleton");
    return container.fetch(request);
  },
} satisfies ExportedHandler<Env>;

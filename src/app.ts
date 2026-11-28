import Fastify from "fastify";

const app = Fastify({
  logger: {
    level: "error"
  },
});

export default app;
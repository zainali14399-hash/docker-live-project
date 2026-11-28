import app from "./app.js";

app.get("/", async () => {
  return {
    message: "Hello from Fastify + TypeScript + Docker!",
  };
});

const start = async () => {
  try {
    await app.listen({
      port: 5000,
      host: "0.0.0.0",
    });
    console.log(`server is running`)
  } catch (error) {
    app.log.error(error);
    process.exit(1);
  }
};

start();
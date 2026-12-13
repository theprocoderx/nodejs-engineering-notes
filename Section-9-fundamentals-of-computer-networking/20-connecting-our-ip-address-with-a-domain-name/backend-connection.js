import { createServer } from "node:http";

const server = createServer((req, res) => {
  res.writeHead(200, {
    "Content-Type": "application/json",
  });

  res.end(
    JSON.stringify({
      message: "Welcome to ProCoderX API",
    }),
  );
});

server.listen(3000, "127.0.0.1", () => {
  console.log("API running on port 3000");
});

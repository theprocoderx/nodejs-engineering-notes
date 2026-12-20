import { createServer } from "node:http";

const server = createServer((req, res) => {
  res.writeHead(200, {
    "Content-Type": "text/plain",
  });

  res.end("Hello from Node.js server on port 3000");
});

server.listen(3000, "127.0.0.1", () => {
  console.log("Server 1: http://localhost:3000");
});

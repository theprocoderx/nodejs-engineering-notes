import { createServer } from "node:http";

const server = createServer((req, res) => {
  res.writeHead(200, {
    "Content-Type": "text/plain",
  });

  res.end("Hello from Node.js server on port 5500");
});

server.listen(5500, "127.0.0.1", () => {
  console.log("Server 3: http://localhost:5500");
});

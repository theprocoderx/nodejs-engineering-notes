import { createServer } from "node:http";

const server = createServer((req, res) => {
  res.writeHead(200, {
    "Content-Type": "text/plain",
  });

  res.end("Hello from Node.js server on port 4000");
});

server.listen(4000, () => {
  console.log("Server 2: http://localhost:4000");
});

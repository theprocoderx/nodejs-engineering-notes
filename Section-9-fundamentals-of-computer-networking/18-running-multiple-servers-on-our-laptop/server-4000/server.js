import { createServer } from "node:http";

const server = createServer((req, res) => {
  res.writeHead(200, {
    "Content-Type": "text/plain",
  });

  res.end("Hello from Node.js Server 2!");
});

server.listen(4000, "0.0.0.0", () => {
  console.log("Server 2 running on port 4000");
});

import { createServer } from "node:http";

const server = createServer((req, res) => {
  res.writeHead(200, {
    "Content-Type": "text/plain",
  });

  res.end("Hello from Node.js Server 1!");
});

server.listen(3000, "0.0.0.0", () => {
  console.log("Server 1 running on port 3000");
});

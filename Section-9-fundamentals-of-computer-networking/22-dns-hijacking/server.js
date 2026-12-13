import { createServer } from "node:http";

const server = createServer((req, res) => {
  res.writeHead(200, {
    "Content-Type": "application/json",
  });

  res.end("{'message':'Hello, world!!'}");
});

server.listen(80, () => {
  console.log("Server running on http://localhost:4000");
});

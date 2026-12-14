import { createServer } from "node:http";

const server = createServer((req, res) => {
  res.writeHead(200, {
    "Content-Type": "application/json",
  });

  res.end("{'message':'Hello, world!!'}");
});

server.listen(4000, () => {
  console.log("Server running on http://localhost:4000");
  console.log(server.address());
});

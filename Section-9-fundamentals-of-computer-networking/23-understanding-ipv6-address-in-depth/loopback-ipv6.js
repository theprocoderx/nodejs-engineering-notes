import { createServer } from "node:http";

const server = createServer((req, res) => {
  res.end("Hello from IPv6!");
});

server.listen(3000, "::1", () => {
  console.log("Server running at http://[::1]:3000");
});

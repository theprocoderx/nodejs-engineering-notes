import { createServer } from "node:http";

const server = createServer((req, res) => {
  res.end("Hello from IPv6!");
});

server.listen(
  {
    host: "::",
    port: 3000,
    ipv6Only: true,
  },
  () => {
    console.log("Server listening on IPv6 port 3000");
  },
);

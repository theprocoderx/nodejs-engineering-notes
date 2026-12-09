import { createServer } from "node:http";

const server = createServer((req, res) => {
  console.log(
    "Layer 7 (HTTP):",
    req.method,
    req.url,
    "Host:",
    req.headers.host,
  );
  console.log("Layer 3/4 (Socket):", {
    remoteAddress: req.socket.remoteAddress,
    remotePort: req.socket.remotePort,
    localPort: req.socket.localPort,
  });

  res.writeHead(200, { "Content-Type": "text/plain; charset=utf-8" });
  res.end("Layers check done");
});

server.listen(3000, "localhost", () => {
  console.log("Running at http://localhost:3000");
});

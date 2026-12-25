const http = require("node:http");

const server = http.createServer((req, res) => {
  res.writeHead(200, {
    "Content-Type": "application/json",
  });

  res.end(
    JSON.stringify({
      message: "Hello from my laptop!",
      client: req.socket.remoteAddress,
    }),
  );
});

server.listen(4000, "0.0.0.0", () => {
  console.log("Server running on port 4000");
});

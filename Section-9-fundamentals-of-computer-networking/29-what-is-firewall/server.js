const http = require("node:http");

const server = http.createServer((req, res) => {
  console.log(`Request received: ${req.method} ${req.url}`);

  res.writeHead(200, {
    "Content-Type": "text/plain",
  });

  res.end("Hello from the Node.js server!");
});

server.listen(4000, "0.0.0.0", () => {
  console.log("Server running on port 4000");
});

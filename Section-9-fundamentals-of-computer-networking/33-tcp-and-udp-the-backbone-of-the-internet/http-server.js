const http = require("node:http");

const HOST = "0.0.0.0";
const PORT = 4000;

const server = http.createServer((req, res) => {
  console.log(`${req.method} ${req.url}`);

  res.writeHead({ "Content-Type": "text/plain" });
  res.end("Hello form the Node.js HTTP server!");
});

server.listen(PORT, HOST, () => {
  console.log(`HTTP server running at http://${HOST}:${PORT}`);
});

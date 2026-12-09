import { createServer } from "node:http";

const server = createServer((req, res) => {
  res.writeHead(200, {
    "Content-Type": "text/html; charset=utf-8",
  });

  res.end(`
    <!DOCTYPE html>
    <html lang="en">
      <head>
        <meta charset="UTF-8" />
        <title>My Node.js Server</title>
      </head>
      <body>
        <h1>Hello from Node.js!</h1>
        <p>This page was sent by an HTTP server. Which makes this very innovative. and what are you doing</p>
      </body>
    </html>
  `);
});

server.listen(3000, "localhost", () => {
  console.log("Server running at http://localhost:3000");
});

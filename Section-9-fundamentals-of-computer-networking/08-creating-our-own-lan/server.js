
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
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>Node.js LAN Server</title>
      </head>
      <body>
        <h1>Hello from Node.js!</h1>
        <p>This page is served by my laptop.</p>
        <p>My mobile phone is accessing it through the LAN.</p>
      </body>
    </html>
  `);
});

server.listen(3000, "0.0.0.0", () => {
  console.log("Server running on port 3000");
});

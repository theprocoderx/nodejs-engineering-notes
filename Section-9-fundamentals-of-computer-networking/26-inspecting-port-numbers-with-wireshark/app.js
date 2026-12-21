import { createServer } from "node:http";

const server = createServer((req, res) => {
  res.writeHead(200, {
    "Content-Type": "application/json",
  });

  res.end(
    JSON.stringify({
      message: "Hello from mobile server!",
    }),
  );
});

server.listen(4000, "0.0.0.0", () => {
  console.log("Server running on port 4000");
});

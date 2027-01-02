import net from "node:net";

const server = net.createServer();

server.listen(4000, "0.0.0.0", () => {
  console.log("Server started on port 4000");
});

server.on("connection", (socket) => {
  console.log("Client connected:", socket.remoteAddress);

  socket.on("data", (chunk) => {
    console.log(`Received data:\n${chunk.toString()}`);
    socket.end("Hello from TCP");
  });

  socket.on("close", () => {
    console.log("Client disconnected:", socket.remoteAddress);
  });
});

import net from "node:net";

const server = net.createServer();

server.listen(4000, "0.0.0.0", () => {
  console.log("server started on port 4000");
});

server.on("connection", (socket) => {
  socket.on("data", (chunk) => {
    console.log(`Received data: ${chunk.toString()}`);
    socket.write("HTTP\n\nGot your Message.");
    socket.end();
  });

  socket.on("close", () => {
    console.log("Client disconnected: ", socket.remoteAddress);
  });
  // console.log(socket.address());
  // console.log(socket.remoteAddress);
  // console.log(socket.remotePort);
  // console.log(socket.remoteFamily);
  console.log("Client connected: ", socket.remoteAddress);
});

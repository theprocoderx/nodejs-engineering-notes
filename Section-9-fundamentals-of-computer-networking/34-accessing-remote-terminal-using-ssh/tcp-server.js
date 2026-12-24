const net = require("node:net");
const HOST = "0.0.0.0";
const PORT = "4000";

const server = net.createServer((socket) => {
  console.log("Client Connected:", socket.remoteAddress);
  socket.setEncoding("utf8");
  socket.on("data", (data) => {
    console.log("Received: ", data);
    socket.write("Message received by TCP server.");
  });

  socket.on("end", () => {
    console.log("Client ended the connection.");
  });

  socket.on("error", (error) => {
    console.log("Socket error: ", error.message);
  });
});

server.listen(4000, "0.0.0.0", () => {
  console.log(`TCP server listening on ${HOST}:${PORT}`);
});

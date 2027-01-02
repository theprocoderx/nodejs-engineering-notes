import dgram from "node:dgram";

const socket = dgram.createSocket("udp4");
const SERVER_HOST = "192.168.31.64";
const SERVER_PORT = 4000;

socket.on("message", (message, remoteAddress) => {
  console.log("Reply: ", message.toString());
  console.log("From: ", remoteAddress);
  socket.close();
});

socket.on("error", (err) => {
  console.error("Socket error: ", err);
  socket.close();
});

socket.send("Hello From Termux", SERVER_PORT, SERVER_HOST, (err) => {
  if (err) {
    console.log("Send Failed: ", err);
    socket.close();
    return;
  }
  console.log(`Sent to ${SERVER_HOST}: ${SERVER_PORT}`);
});

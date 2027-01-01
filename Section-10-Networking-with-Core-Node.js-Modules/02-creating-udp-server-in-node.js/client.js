import dgram from "node:dgram";
const socket = dgram.createSocket("udp4");
socket.on("message", (message, remoteAddress) => {
  console.log(message.toString());
  console.log(remoteAddress);
  socket.close();
});

socket.send("Message received from Client.js", 4000, "192.168.31.64", () => {
  console.log("Message Sent");
});

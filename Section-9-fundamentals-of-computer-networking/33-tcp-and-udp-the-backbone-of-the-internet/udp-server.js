const dgram = require("node:dgram");

const HOST = "0.0.0.0";
const PORT = 5000;

const server = dgram.createSocket("udp4");

server.on("message", (message, remoteInfo) => {
  console.log(`Received: ${message}`);

  console.log(`From: ${remoteInfo.address}:${remoteInfo.port}`);

  const response = Buffer.from("Message received by UDP server.");

  server.send(response, remoteInfo.port, remoteInfo.address, (error) => {
    if (error) {
      console.error("Response error: ", error.message);
    }
  });
});

server.on("error", (error) => {
  console.error("UDP server error: ", error.message);
  server.close();
});

server.on("listening", () => {
  const address = server.address();

  console.log(`UDP server listening on ${address.address}:${address.port}`);
});

server.bind(PORT, HOST);

import dgram from "node:dgram";
import { createWriteStream } from "node:fs";
import { writeFile } from "node:fs/promises";
const socket = dgram.createSocket("udp4");

const writerStream = createWriteStream("css2.mp4");

socket.on("message", (message, remoteAddress) => {
  if (message.toString() === "EOF") {
    socket.send(
      "File uploaded successfully on the server",
      remoteAddress.port,
      remoteAddress.address,
    );
  } else {
    writerStream.write(message);
  }
});

socket.bind({ port: 4000 }, () => {
  console.log(socket.address());
  const address = socket.address();
  console.log(`Listening on port ${address.port}`);
});

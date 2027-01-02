import dgram from "node:dgram";
import { createReadStream } from "node:fs";
import { readFile } from "node:fs/promises";

const socket = dgram.createSocket("udp4");
const SERVER_HOST = "192.168.31.64";
const SERVER_PORT = 4000;

socket.on("message", (message, remoteAddress) => {
  console.log("Reply: ", message.toString());
  console.log("From: ", remoteAddress);
  socket.close();
});

const readStream = createReadStream("C:\\Users\\user\\Desktop\\css.mp4", {
  highWaterMark: 1000,
});

readStream.on("data", (chunk) => {
  socket.send(chunk, SERVER_PORT, SERVER_HOST, (err) => {
    if (err) {
      console.log("Send Failed: ", err);
      socket.close();
      return;
    }
  });
});

socket.on("error", (err) => {
  console.error("Socket error: ", err);
  socket.close();
});

readStream.on("end", () => {
  socket.send("EOF", SERVER_PORT, SERVER_HOST, () => {
    console.log("Message Sent");
  });
});

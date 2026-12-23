const dgram = require("node:dgram");

const HOST = "127.0.0.1";
const PORT = 5000;

const client = dgram.createSocket("udp4");

const message = Buffer.from("Hello form UDP client.");

client.send(message, PORT, HOST, (error) => {
  if (error) {
    console.error("Sent error: ", error.message);

    client.close();
  }
});

client.on("message", (response) => {
  console.log("Server response: ", response.toString());
  client.close();
});

client.on("error", (error) => {
  console.error("UDP client error:", error.message);
  client.close();
});

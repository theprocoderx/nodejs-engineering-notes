const net = require("node:net");

const HOST = "127.0.0.1";
const PORT = 4000;

const client = net.createConnection({ host: HOST, port: PORT }, () => {
  console.log("Connected to TCP Server.");
  client.write("Hello from TCP Client.");
});

client.setEncoding("utf8");

client.on("data", (data) => {
  console.log("Server response: ", data);

  client.end();
});

client.on("end", () => {
  console.log("Disconnected from TCP server.");
});

client.on("error", (error) => {
  console.log("Client error: ", error.message);
});

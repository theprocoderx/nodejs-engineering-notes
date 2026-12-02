import fs from "node:fs";

let fd;

try {
  fd = fs.openSync("output.txt", "w");

  const buffer = Buffer.from("Hello from Node.js");

  const bytesWritten = fs.writeSync(fd, buffer, 0, buffer.length, 0);

  console.log("Bytes written:", bytesWritten);
  console.log("Buffer data:", buffer.toString());
} catch (error) {
  console.error(error.message);
} finally {
  if (fd !== undefined) {
    fs.closeSync(fd);
  }
}

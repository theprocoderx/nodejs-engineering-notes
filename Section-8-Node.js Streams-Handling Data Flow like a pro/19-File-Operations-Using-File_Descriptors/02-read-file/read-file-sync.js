import fs from "node:fs";

let fd;

try {
  fd = fs.openSync("example.txt", "r");

  const buffer = Buffer.alloc(5);

  const bytesRead = fs.readSync(fd, buffer, 0, 5, 0);

  console.log("Bytes read:", bytesRead);

  console.log(buffer.toString("utf8", 0, bytesRead));
} catch (error) {
  console.error(error.message);
} finally {
  if (fd !== undefined) {
    fs.closeSync(fd);
  }
}

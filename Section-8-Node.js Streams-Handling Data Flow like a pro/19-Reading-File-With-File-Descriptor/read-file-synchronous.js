import fs from "node:fs";

let fd;

try {
  fd = fs.openSync("text.txt", "r");

  const buffer = Buffer.alloc(10);

  const bytesRead = fs.readSync(fd, buffer, 0, buffer.length, 0);

  console.log(buffer.toString("utf8", 0, bytesRead));
} catch (err) {
  console.error("File operation failed:", err);
} finally {
  if (fd !== undefined) {
    fs.closeSync(fd);
  }
}

import fs from "node:fs";

let fd;

try {
  fd = fs.openSync("output.txt", "w");

  const buffer = Buffer.from("Hello from writeSync!");

  const bytesWritten = fs.writeSync(fd, buffer, 0, buffer.length, 0);

  console.log(`${bytesWritten} bytes written successfully.`);
} catch (err) {
  console.error("File operation failed:", err.message);
} finally {
  if (fd !== undefined) {
    fs.closeSync(fd);
  }
}

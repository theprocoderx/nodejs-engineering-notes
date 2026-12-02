import fs from "node:fs";

let fd;

try {
  fd = fs.openSync("example.txt", "r");

  console.log("File opened:", fd);
} catch (error) {
  console.error(error.message);
} finally {
  if (fd !== undefined) {
    fs.closeSync(fd);
    console.log("File descriptor closed.");
  }
}

import fs from "node:fs";

try {
  const fd = fs.openSync("example.txt", "r");

  console.log("File descriptor:", fd);
  console.log("File opened successfully.");

  fs.closeSync(fd);
} catch (error) {
  console.error(error.message);
}

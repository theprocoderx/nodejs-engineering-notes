import fs from "node:fs";

fs.open("example.txt", "r", (err, fd) => {
  if (err) {
    console.error("Unable to open file:", err.message);
    return;
  }

  console.log("File opened successfully.");
  console.log("File descriptor:", fd);
  fs.close(fd);
});

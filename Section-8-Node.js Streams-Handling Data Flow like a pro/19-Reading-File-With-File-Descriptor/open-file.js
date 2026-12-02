import fs from "node:fs";

fs.open("text.txt", "r", (err, fd) => {
  if (err) {
    console.error("Error opening file:", err);
    return;
  }

  console.log("File Descriptor:", fd);
});

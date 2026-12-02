import fs from "node:fs";

fs.open("text1.txt", "wx", (err, fd) => {
  if (err) {
    console.error("Unable to create file:", err.message);
    return;
  }

  console.log("New file created:", fd);
  fs.close(fd, () => {});
});

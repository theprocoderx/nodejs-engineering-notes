import fs from "node:fs";

fs.open("text.txt", "w", (err, fd) => {
  if (err) throw err;

  console.log("File opened for writing:", fd);
  fs.close(fd, () => {});
});

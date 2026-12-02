import fs from "node:fs";

fs.open("text.txt", "r+", (err, fd) => {
  if (err) throw err;

  console.log("File opened for reading and writing:", fd);
  fs.close(fd, () => {});
});

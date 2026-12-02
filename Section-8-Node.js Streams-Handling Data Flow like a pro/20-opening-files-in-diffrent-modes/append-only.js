import fs from "node:fs";
fs.open("text.txt", "a", (err, fd) => {
  if (err) throw err;

  console.log("File opened for appending:", fd);
  fs.close(fd, () => {});
});

import fs from 'node:fs'

fs.open("text.txt", "r", (err, fd) => {
  if (err) throw err;

  console.log("File opened for reading:", fd);
  fs.close(fd, () => {});
});

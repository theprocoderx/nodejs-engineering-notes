import fs from "node:fs";

const fd = fs.openSync(
  "example.txt",
  fs.constants.O_RDWR | fs.constants.O_CREAT,
);
console.log('File Open Successfull')
console.log('File descriptor', fd)
fs.closeSync(fd);

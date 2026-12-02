import fs from "node:fs";

let fd = fs.openSync("text.txt", "a");

// fs.writeSync(fd, "Hello Node.js!. How are you. are you credible?.");
fs.writeSync(
  fd,
  " 779 train number. Are you interested to become a fullstack develop.",
);

import fs from "fs";

const fd1 = fs.openSync("text.txt");
const fd2 = fs.openSync("data.txt");
const fd3 = fs.openSync("package.json");

console.log({fd1, fd2, fd3})

// console.log('Process.stdin FD:', process.stdin.fd)
// console.log('Process.stdout FD:', process.stdout.fd)
// console.log('Process.stderr FD:', process.stderr.fd)

// fs.open("text.txt", (err, fd) => {
//   console.log(fd);
// });

// fs.open("data.txt", (err, fd) => {
//   console.log(fd);
// });

// fs.open("package.json", (err, fd) => {
//   console.log(fd);
// });

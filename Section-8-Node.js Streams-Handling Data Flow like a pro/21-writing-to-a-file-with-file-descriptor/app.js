import fs from "node:fs";

const fd = fs.openSync("text.txt", "w");

const bytesWritten = fs.writeSync(fd, "त्र");

console.log(bytesWritten);

// const buffer = Buffer.from("Hello Node.js. are you progressing.");

// fs.write(fd, "त्र", (err, bytesWritten, buffData) => {
//   if (err) console.log(err.message);

//   console.log(bytesWritten);
//   console.log(buffData.toString());
// });

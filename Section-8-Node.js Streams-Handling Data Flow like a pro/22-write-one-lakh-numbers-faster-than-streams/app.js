import fs from "node:fs";

// in previous code execution time = 40sec
// time = 35sec
// console.time();

// for (let i = 1; i <= 100000; i++) {
//   if (i === 1) {
//     fs.writeFileSync("numbers.txt", `${i}, `, (err) => {});
//   } else {
//     fs.appendFileSync("numbers.txt", `${i}, `, (err) => {});
//   }
// }
// console.timeEnd();

// at in this code execution time is 900ms only
console.time();
const fd = fs.openSync("number.txt", "w");

for (let i = 1; i <= 100000; i++) {
  fs.writeSync(fd, `${i}, `);
}

fs.closeSync(fd);
console.timeEnd();

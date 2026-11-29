import fs, { createReadStream } from "node:fs";
// time = 20 ms
console.time();

const writeStream = fs.createWriteStream("streamNumbers.txt");
for (let i = 1; i <= 100000; i++) {
  writeStream.write(`${i}, `);
}
writeStream.end();

writeStream.on("finish", () => {
  console.log("Stream finish");
  console.timeEnd();
});

// ============= for printing numbers in synchronous way we use writeFileSync

// time = 40sec
// console.time();

// for (let i = 1; i <= 100000; i++) {
//   if (i === 1) {
//     fs.writeFileSync("numbers.txt", `${i}, `, (err) => {});
//   } else {
//     fs.appendFileSync("numbers.txt", `${i}, `, (err) => {});
//   }
// }
// console.timeEnd();

//================== It doesn't print numbers in synchronous way
// console.time();

// for (let i = 1; i <= 5000; i++) {
//   if (i === 1) {
//     fs.writeFile("numbers.txt", `${i},`, (err) => {
//       if (err) console.log(err);
//       if (i === 5000) {
//         console.timeEnd();
//       }
//     });
//   } else {
//     fs.appendFile("numbers.txt", `${i},`, (err) => {
//       if (err) console.log(err);
//       if (i === 5000) {
//         console.timeEnd();
//       }
//     });
//   }
// }




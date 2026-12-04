import fs from "fs";

console.time();
const buffer = Buffer.allocUnsafe(16 * 1024);
// const buffer = Buffer.allocUnsafe(4);

// at in this code execution time is 900ms only

// for 10 values time = 1.476ms

// now 100000 number writing execution time is 55ms
const fd = fs.openSync("number.txt", "w");

let totalBytesWrittenInBuffer = 0;

let remainingStr = "";

for (let i = 1; i <= 100000; i++) {
  let str = `${i}, `;
  str = remainingStr + str;

  const bytesWritten = buffer.write(str, totalBytesWrittenInBuffer);

  const writtenBytesDiff = str.length - bytesWritten;

  remainingStr = "";

  if (writtenBytesDiff !== 0) {
    remainingStr += str.slice(bytesWritten);
  }

  totalBytesWrittenInBuffer += bytesWritten;

  if (totalBytesWrittenInBuffer === buffer.byteLength) {
    fs.writeSync(fd, buffer);
    totalBytesWrittenInBuffer = 0;
  }
}

fs.writeSync(fd, buffer.subarray(0, totalBytesWrittenInBuffer) + remainingStr);
fs.closeSync(fd);
console.timeEnd();

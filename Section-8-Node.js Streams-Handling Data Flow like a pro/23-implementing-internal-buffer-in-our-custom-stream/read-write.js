import fs from "fs";

console.time();

const buffer = Buffer.allocUnsafe(16 * 1024);
const inFd = fs.openSync("number.txt", "r");
const outFd = fs.openSync("output.txt", "w"); // Naya add: write ke liye file open

while (true) {
  const bytesRead = fs.readSync(inFd, buffer, 0, buffer.byteLength, null);

  if (bytesRead === 0) {
    break;
  }

  // Naya add: sirf utne hi bytes likhein jitne read hue hain (0 se bytesRead)
  fs.writeSync(outFd, buffer, 0, bytesRead);
}

fs.closeSync(inFd);
fs.closeSync(outFd); // Naya add: output file close karna na bhoolein
console.timeEnd();

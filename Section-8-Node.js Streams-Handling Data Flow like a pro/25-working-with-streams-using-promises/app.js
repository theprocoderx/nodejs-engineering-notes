import fs from "node:fs/promises";
import { pipeline } from "node:stream/promises";

console.time("MP4 File Copy");

const sourcePath = String.raw`C:\Users\user\Desktop\streams.mp4`;

// Open source and destination files.
const fileHandleRead = await fs.open(sourcePath, "r");
const fileHandleWrite = await fs.open("streams-copy.mp4", "w");

// Create readable and writable streams.
const readStream = fileHandleRead.createReadStream();
const writeStream = fileHandleWrite.createWriteStream();

try {
  // Transfer data from source to destination.
  await pipeline(readStream, writeStream);

  console.log("File copied successfully.");
} catch (error) {
  console.error("File copying failed:", error);
  process.exitCode = 1;
} finally {
  console.timeEnd("MP4 File Copy");
}

// How it works:
// 1. fs.open() opens the source and destination files and returns FileHandle objects.
// 2. createReadStream() creates a readable stream from the source FileHandle.
// 3. createWriteStream() creates a writable stream from the destination FileHandle.
// 4. pipeline() connects both streams and returns a Promise.
// 5. await waits until copying finishes or an error occurs.
// The FileHandle-created streams close their associated file handles automatically by default.

import fs from "node:fs";
import { finished } from "node:stream/promises";

console.time("Streams with pipe");

const readStream = fs.createReadStream(
  String.raw`C:\Users\user\Desktop\streams.mp4`,
);

const writeStream = fs.createWriteStream("copy-using-pipe.mp4");

// Wait for the destination stream to finish.
const completion = finished(writeStream);

// Handle source errors because pipe() does not forward them.
readStream.on("error", (error) => {
  writeStream.destroy(error);
});

// Transfer data.
readStream.pipe(writeStream);

try {
  await completion;
  console.log("File copied successfully.");
} catch (error) {
  console.error("File copying failed:", error);
  process.exitCode = 1;
} finally {
  console.timeEnd("Streams with pipe");
}

// How it works:
// - createReadStream() reads the source file in chunks.
// - createWriteStream() writes incoming chunks to the destination.
// - pipe() connects both streams and manages backpressure.
// - finished() lets us await the completion of the writable stream.
// Note that pipe() does not automatically forward errors from the readable stream to the writable stream. That is why the example handles source errors explicitly.

import fs from "node:fs/promises";

console.time("fs.copyFile");

await fs.copyFile(
  String.raw`C:\Users\user\Desktop\streams.mp4`,
  "copy-using-copyFile.mp4",
);

console.timeEnd("fs.copyFile");

console.log("File copied successfully.");

// How it works:
// - fs.copyFile() copies the source file to the destination.
// - It creates the destination if it does not exist.
// - It overwrites the destination if it already exists.
// - It returns a Promise, so we can use await.
// You do not need to manually create readable or writable streams.

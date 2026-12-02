import { open } from "node:fs/promises";

async function writeFile() {
  let fileHandle;

  try {
    fileHandle = await open("output.txt", "w");

    const buffer = Buffer.from("Learning Node.js File System");

    const { bytesWritten } = await fileHandle.write(
      buffer,
      0,
      buffer.length,
      0,
    );

    console.log("Bytes written:", bytesWritten);
  } catch (error) {
    console.error("Write error:", error.message);
  } finally {
    await fileHandle?.close();
  }
}

writeFile();

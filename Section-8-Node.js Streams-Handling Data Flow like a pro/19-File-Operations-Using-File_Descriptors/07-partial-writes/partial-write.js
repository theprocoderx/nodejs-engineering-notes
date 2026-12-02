import { open } from "node:fs/promises";

async function writeAll(fileHandle, buffer) {
  let offset = 0;

  while (offset < buffer.length) {
    const { bytesWritten } = await fileHandle.write(
      buffer,
      offset,
      buffer.length - offset,
      null,
    );

    if (bytesWritten === 0) {
      throw new Error("Unable to make progress while writing.");
    }

    offset += bytesWritten;
  }
}

async function main() {
  let fileHandle;

  try {
    fileHandle = await open("output.txt", "w");

    const buffer = Buffer.from("Hello from Node.js");

    await writeAll(fileHandle, buffer);

    console.log("All data written successfully.");
  } catch (error) {
    console.error(error.message);
  } finally {
    await fileHandle?.close();
  }
}

main();

import fs from "node:fs/promises";

async function writeAll(fileHandle, buffer, position = null) {
  let offset = 0;

  while (offset < buffer.length) {
    const { bytesWritten } = await fileHandle.write(
      buffer,
      offset,
      buffer.length - offset,
      position === null ? null : position + offset,
    );

    if (bytesWritten === 0) {
      throw new Error("Unable to make progress while writing.");
    }

    offset += bytesWritten;
  }

  return offset;
}
async function main() {
  let fileHandle;

  try {
    fileHandle = await fs.open("output.txt", "w");

    const buffer = Buffer.from("Complete file writing with FileHandle.");

    const bytesWritten = await writeAll(fileHandle, buffer, 0);

    console.log(`${bytesWritten} bytes written successfully.`);
  } catch (err) {
    console.error("Write failed:", err.message);
  } finally {
    await fileHandle?.close();
  }
}

await main();

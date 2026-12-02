import { open } from "node:fs/promises";

async function readAll(fileHandle, chunkSize = 64 * 1024) {
  const chunks = [];
  const buffer = Buffer.alloc(chunkSize);

  while (true) {
    const { bytesRead } = await fileHandle.read(buffer, 0, buffer.length, null);

    if (bytesRead === 0) {
      break;
    }

    // Jitne bytes actually read hue, sirf utna slice store karein
    chunks.push(Buffer.from(buffer.subarray(0, bytesRead)));
  }

  return Buffer.concat(chunks);
}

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
  let fileHandleRead;
  let fileHandleWrite;

  try {
    fileHandleRead = await open("example.txt", "r");
    fileHandleWrite = await open("output.txt", "w");

    const dataBuffer = await readAll(fileHandleRead);
    await writeAll(fileHandleWrite, dataBuffer);

    console.log(dataBuffer.toString("utf8"));
    console.log("All data written successfully.");
  } catch (error) {
    console.error(error.message);
  } finally {
    await fileHandleRead?.close();
    await fileHandleWrite?.close();
  }
}

main();

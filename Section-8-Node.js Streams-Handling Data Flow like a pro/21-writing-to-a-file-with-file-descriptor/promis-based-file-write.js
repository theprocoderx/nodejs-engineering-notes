import fs from "node:fs/promises";

async function writeFile() {
  let fileHandle;

  try {
    fileHandle = await fs.open("output.txt", "w");

    const buffer = Buffer.from("Hello from promise-based file writing!");

    const { bytesWritten } = await fileHandle.write(
      buffer,
      0,
      buffer.length,
      0,
    );

    console.log(`${bytesWritten} bytes written successfully.`);
  } catch (err) {
    console.error("File operation failed:", err.message);
  } finally {
    await fileHandle?.close();
  }
}

await writeFile();

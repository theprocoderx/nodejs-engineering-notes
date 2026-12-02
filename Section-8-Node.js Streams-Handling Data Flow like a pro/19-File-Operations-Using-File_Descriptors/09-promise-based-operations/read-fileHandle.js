import { open } from "node:fs/promises";

async function readFile() {
  let fileHandle;

  try {
    fileHandle = await open("example.txt", "r");

    const buffer = Buffer.alloc(5);

    const { bytesRead } = await fileHandle.read(buffer, 0, 5, 0);

    console.log("Bytes read:", bytesRead);

    console.log(buffer.toString("utf8", 0, bytesRead));
  } catch (error) {
    console.error("Read error:", error.message);
  } finally {
    await fileHandle?.close();
  }
}

readFile();

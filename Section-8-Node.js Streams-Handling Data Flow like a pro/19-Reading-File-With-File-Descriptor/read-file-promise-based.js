import fs from "node:fs/promises";

let fileHandle;

try {
  fileHandle = await fs.open("text.txt", "r");

  const buffer = Buffer.alloc(20);

  const { bytesRead } = await fileHandle.read(buffer, 0, buffer.length, 0);

  console.log(buffer.toString("utf8", 0, bytesRead));
} catch (err) {
  console.error("File operation failed:", err);
} finally {
  await fileHandle?.close();
}

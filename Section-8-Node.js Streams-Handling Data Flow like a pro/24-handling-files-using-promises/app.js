import fs from "node:fs/promises";

const fileHandle = await fs.open("text.txt", "r+");

try {
  // Read 10 bytes from the file.
  const { buffer, bytesRead } = await fileHandle.read({
    buffer: Buffer.alloc(10),
  });

  console.log(buffer);
  console.log(bytesRead);

  // Write data to the file.
  const { buffer: writtenBuffer, bytesWritten } = await fileHandle.write(
    Buffer.from("Hello dear Node.js. How are you."),
  );

  console.log({ writtenBuffer });
  console.log({ bytesWritten });
} finally {
  await fileHandle.close();
}

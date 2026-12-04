import fs from "node:fs/promises";

const fileHandle = await fs.open("text.txt", "r+");

try {
  const buffer = Buffer.alloc(10);
  const { bytesRead } = await fileHandle.read({
    buffer,
    offset: 0,
    length: buffer.length,
    position: 0,
  });

  console.log(buffer.subarray(0, bytesRead).toString("utf8"));
  console.log(bytesRead);

  // Position 0 se likhne ke liye explicitly 0 pass karein, aur await lagayein
  await fileHandle.write("Hii Node.js", 0, "utf8");
} finally {
  await fileHandle.close();
}

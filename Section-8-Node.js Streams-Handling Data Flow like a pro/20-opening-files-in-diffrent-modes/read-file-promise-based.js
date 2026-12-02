import fs from "node:fs/promises";

async function openFile() {
  let fileHandle;

  try {
    fileHandle = await fs.open("text.txt", "r");

    console.log("File opened successfully");
    console.log("File descriptor:", fileHandle.fd);
  } catch (err) {
    console.error("File operation failed:", err.message);
  } finally {
    await fileHandle?.close();
  }
}

openFile();


import fs from 'node:fs'

try {
  const fd = fs.openSync("text.txt", "r");

  console.log("File opened successfully:", fd);

  fs.closeSync(fd);
} catch (err) {
  console.error("File operation failed:", err.message);
}

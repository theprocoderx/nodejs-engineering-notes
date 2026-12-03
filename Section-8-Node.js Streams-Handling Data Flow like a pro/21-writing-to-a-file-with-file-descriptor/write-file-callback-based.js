import fs from "node:fs";

fs.open("output.txt", "w", (err, fd) => {
  if (err) {
    console.error("Error opening file:", err.message);
    return;
  }

  const buffer = Buffer.from("Hello, Node.js!");

  fs.write(fd, buffer, 0, buffer.length, 0, (err, bytesWritten) => {
    if (err) {
      console.error("Error writing file:", err.message);
    } else {
      console.log(`${bytesWritten} bytes written successfully.`);
    }

    fs.close(fd, (closeErr) => {
      if (closeErr) {
        console.error("Error closing file:", closeErr.message);
      }
    });
  });
});

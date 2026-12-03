import fs from "node:fs";

fs.open("output.txt", "r+", (err, fd) => {
  if (err) {
    console.error("Open failed:", err.message);
    return;
  }

  const buffer = Buffer.from("Node.js");

  fs.write(fd, buffer, 0, buffer.length, 6, (err, bytesWritten) => {
    if (err) {
      console.error("Write failed:", err.message);
    } else {
      console.log(`${bytesWritten} bytes written at position 6.`);
    }

    fs.close(fd, (closeErr) => {
      if (closeErr) console.error(closeErr);
    });
  });
});

// Note: The r+ flag opens an existing file without truncating its content. If the file does not exist, opening it fails.

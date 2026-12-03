import fs from "node:fs";

fs.open("output.txt", "a", (err, fd) => {
  if (err) {
    console.error("Open failed:", err.message);
    return;
  }

  const buffer = Buffer.from("\nNew data appended.");

  fs.write(fd, buffer, 0, buffer.length, null, (err, bytesWritten) => {
    if (err) {
      console.error("Write failed:", err.message);
    } else {
      console.log(`${bytesWritten} bytes appended successfully.`);
    }

    fs.close(fd, (closeErr) => {
      if (closeErr) console.error(closeErr);
    });
  });
});

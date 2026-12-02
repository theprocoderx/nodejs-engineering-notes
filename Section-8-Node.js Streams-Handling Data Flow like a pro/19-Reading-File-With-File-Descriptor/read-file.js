import fs from "node:fs";

fs.open("text.txt", "r", (err, fd) => {
  if (err) {
    console.error("Error opening file:", err);
    return;
  }

  const buffer = Buffer.alloc(20);

  fs.read(fd, buffer, 0, buffer.length, 0, (err, bytesRead, buffer) => {
    if (err) {
      console.error("Error reading file:", err);
      fs.close(fd, () => {});
      return;
    }

    console.log("Bytes Read:", bytesRead);
    console.log("File Content:", buffer.toString("utf8", 0, bytesRead));

    fs.close(fd, (err) => {
      if (err) {
        console.error("Error closing file:", err);
        return;
      }

      console.log("File closed successfully.");
    });
  });
});

import fs from "node:fs";

fs.open("text.txt", "r", (err, fd) => {
  if (err) {
    console.error("Error opening file:", err);
    return;
  }

  const buffer = Buffer.alloc(5);

  function readChunk() {
    fs.read(fd, buffer, 0, buffer.length, null, (err, bytesRead) => {
      if (err) {
        console.error("Error reading file:", err);

        fs.close(fd, () => {});
        return;
      }

      if (bytesRead === 0) {
        fs.close(fd, (err) => {
          if (err) {
            console.error("Error closing file:", err);
            return;
          }

          console.log("\nFile reading completed.");
        });

        return;
      }

      console.log(buffer.toString("utf8", 0, bytesRead));

      readChunk();
    });
  }

  readChunk();
});

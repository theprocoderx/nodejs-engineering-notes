import fs from "node:fs";

fs.open("example.txt", "r", (err, fd) => {
  if (err) {
    console.error("Open error:", err.message);
    return;
  }

  const buffer = Buffer.alloc(5);

  fs.read(fd, buffer, 0, 5, 0, (err, bytesRead, buffer) => {
    if (err) {
      console.error("Read error:", err.message);
    } else {
      console.log("Bytes read:", bytesRead);

      console.log("File content:", buffer.toString("utf8", 0, bytesRead));
    }

    fs.close(fd, (closeError) => {
      if (closeError) {
        console.error("Close error:", closeError.message);
      }
    });
  });
});

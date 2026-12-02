import fs from "node:fs";

fs.open("output.txt", "w", (err, fd) => {
  if (err) {
    console.error("Open error:", err.message);
    return;
  }

  const buffer = Buffer.from("Hello from Node.js");

  fs.write(fd, buffer, 0, buffer.length, 0, (err, bytesWritten) => {
    if (err) {
      console.error("Write error:", err.message);
    } else {
      console.log("Bytes written:", bytesWritten);
      console.log("Buffer data:", buffer.toString());
    }

    fs.close(fd, (closeError) => {
      if (closeError) {
        console.error("Close error:", closeError.message);
      }
    });
  });
});

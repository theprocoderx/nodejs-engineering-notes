import fs from "node:fs";

function writeAll(fd, buffer, position, callback) {
  let offset = 0;

  function writeNext() {
    if (offset >= buffer.length) {
      callback(null, offset);
      return;
    }

    fs.write(
      fd,
      buffer,
      offset,
      buffer.length - offset,
      position === null ? null : position + offset,
      (err, bytesWritten) => {
        if (err) {
          callback(err);
          return;
        }

        if (bytesWritten === 0) {
          callback(new Error("Unable to make progress while writing."));
          return;
        }

        offset += bytesWritten;
        writeNext();
      },
    );
  }

  writeNext();
}
fs.open("output.txt", "w", (err, fd) => {
  if (err) {
    console.error("Open failed:", err.message);
    return;
  }

  const buffer = Buffer.from("Writing complete data using a file descriptor.");

  writeAll(fd, buffer, 0, (err, bytesWritten) => {
    if (err) {
      console.error("Write failed:", err.message);
    } else {
      console.log(`${bytesWritten} bytes written successfully.`);
    }

    fs.close(fd, (closeErr) => {
      if (closeErr) {
        console.error("Close failed:", closeErr.message);
      }
    });
  });
});

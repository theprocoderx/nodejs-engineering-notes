import fs from "node:fs";

fs.open("output.txt", "w", (err, fd) => {
  if (err) {
    console.error("Open failed:", err.message);
    return;
  }

  fs.write(fd, "Hello directly from a string!", 0, "utf8", (err, written) => {
    if (err) {
      console.error("Write failed:", err.message);
    } else {
      console.log("Bytes written:", written);
    }

    fs.close(fd, (closeErr) => {
      if (closeErr) console.error(closeErr);
    });
  });
});

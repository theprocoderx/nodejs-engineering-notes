import fs from "node:fs";

fs.open("example.txt", "r", (err, fd) => {
  if (err) {
    console.error(err.message);
    return;
  }

  fs.close(fd, (err) => {
    if (err) {
      console.error("Close error:", err.message);
      return;
    }

    console.log("File descriptor closed.");
  });
});

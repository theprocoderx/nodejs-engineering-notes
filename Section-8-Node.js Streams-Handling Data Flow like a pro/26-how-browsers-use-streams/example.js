import http from "node:http";
import fs from "node:fs";
import fsp from "node:fs/promises";

const server = http.createServer(async (req, res) => {
  res.setHeader("access-control-allow-origin", "*");
  res.setHeader("content-type", "text/plain; charset=utf-8");

  let fileHandle;
  let readStream;

  try {
    fileHandle = await fsp.open("abc.txt", "r");
    readStream = fs.createReadStream(null, {
      fd: fileHandle.fd,
      highWaterMark: 1,
      autoClose: false,
    });

    readStream.on("data", (chunk) => {
      res.write(chunk);
      readStream.pause();

      setTimeout(() => {
        // Agar client/response pehle hi band ho gaya ho toh resume na karein
        if (!res.destroyed && !readStream.destroyed) {
          readStream.resume();
        }
      }, 100);
    });

    readStream.on("end", async () => {
      res.end();
      console.log("Stream is ended successfully.");
      await fileHandle?.close().catch(() => {});
    });

    readStream.on("error", async (err) => {
      if (!res.headersSent) {
        res.statusCode = err.code === "ENOENT" ? 404 : 500;
        res.end(err.code === "ENOENT" ? "File not found" : "Stream Error");
      } else {
        res.destroy(err);
      }
      await fileHandle?.close().catch(() => {});
    });
  } catch (err) {
    if (!res.headersSent) {
      res.statusCode = err.code === "ENOENT" ? 404 : 500;
      res.end(err.code === "ENOENT" ? "File not found" : "Server Error");
    }
    await fileHandle?.close().catch(() => {});
  }
});

server.listen(4000, "localhost", () => {
  console.log("Server Started");
});

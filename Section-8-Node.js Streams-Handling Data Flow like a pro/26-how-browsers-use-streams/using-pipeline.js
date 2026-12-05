import http from "node:http";
import fs from "node:fs/promises";
import { pipeline } from "node:stream/promises";

const server = http.createServer(async (req, res) => {
  let fileHandle;

  try {
    fileHandle = await fs.open(
      String.raw`C:\Users\user\Desktop\streams.mp4`,
      "r",
    );

    const { size } = await fileHandle.stat();

    res.writeHead(200, {
      "Content-Type": "video/mp4",
      "Content-Length": size,
      // "Content-Disposition": "attachment; filename=stream.mp4",
      "Content-Disposition": "inline; filename=stream.mp4",
    });

    const readStream = fileHandle.createReadStream();

    await pipeline(readStream, res);

    console.log("File transferred successfully.");
  } catch (error) {
    console.error("Transfer failed:", error);

    if (!res.headersSent) {
      res.writeHead(500);
      res.end("Unable to transfer the video.");
    } else if (!res.destroyed) {
      res.destroy(error);
    }
  }
});

server.listen(4000, "localhost", () => {
  console.log("Server started at http://localhost:4000");
});

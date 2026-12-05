import http from "node:http";
import fs from "node:fs/promises";

const server = http.createServer(async (req, res) => {
  try {
    res.setHeader("Access-Control-Allow-Origin", "*");
    res.setHeader("Content-Type", "video/mp4");
    // res.setHeader("Content-Disposition", "attachment; filename=stream.mp4");
    res.setHeader("Content-Disposition", "inline; filename=streams.mp4");

    const fileHandle = await fs.open(
      String.raw`C:\Users\user\Desktop\streams.mp4`,
      "r",
    );

    const { size } = await fileHandle.stat();

    res.setHeader("Content-Length", size);

    const readStream = fileHandle.createReadStream({
      highWaterMark: 10 * 1024,
    });

    readStream.on("data", (chunk) => {
      res.write(chunk);

      readStream.pause();

      setTimeout(() => {
        readStream.resume();
      }, 100);
    });

    readStream.on("end", () => {
      res.end();
      console.log("Stream ended successfully.");
    });

    readStream.on("error", (error) => {
      console.error("File stream error:", error);

      if (!res.headersSent) {
        res.writeHead(500);
      }

      res.end();
    });
  } catch (error) {
    console.error("Server error:", error);

    if (!res.headersSent) {
      res.writeHead(500);
    }

    res.end("Unable to read the video file.");
  }
});

server.listen(4000, "localhost", () => {
  console.log("Server started at http://localhost:4000");
});

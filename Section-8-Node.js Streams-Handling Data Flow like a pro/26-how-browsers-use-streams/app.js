import http from "http";
import fs from "fs/promises";

const server = http.createServer(async (req, res) => {
  res.setHeader("access-control-allow-origin", "*");
  res.setHeader("content-type", "video/mp4");
  res.setHeader("content-Disposition", "attachment; filename=stream.mp4");

  const fileHandle = await fs.open("C:\\Users\\user\\Desktop\\streams.mp4");

  const { size } = await fileHandle.stat();
  res.setHeader("Content-Length", size);
  const readStream = fileHandle.createReadStream({
    highWaterMark: 10 * 1024 * 1024,
  });

  readStream.on("data", (chunk) => {
    res.write(chunk);
    readStream.pause();
    setTimeout(() => {
      readStream.resume();
    }, 500);
  });

  readStream.on("end", () => {
    res.end();
    console.log("Stream is ended successfully.");
  });
});

server.listen(4000, "localhost", () => {
  console.log("Server Started");
});

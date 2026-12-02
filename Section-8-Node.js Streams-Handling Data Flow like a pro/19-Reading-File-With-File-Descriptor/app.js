import fs from "node:fs";
import { isArrayBufferView } from "node:util/types";

const fd = fs.openSync("text.txt");

const readBuffer = Buffer.alloc(10);

fs.read(
  fd,
  { buffer: readBuffer, length: 5, position: 2, offset: 2 },
  (err, bytesRead, buffData) => {
    // console.log(err)
    // console.log(fd);
    console.log(bytesRead);
    console.log(buffData.toString());
    console.log(buffData.byteLength);
    console.log(buffData);
  },
);

import fs from "node:fs";

console.time("Stream writing");

const writeStream = fs.createWriteStream("streamNumbers.txt");

let i = 1;

function writeNumbers() {
  while (i <= 100000) {
    const canContinue = writeStream.write(`${i}, `);

    i++;

    if (!canContinue) {
      writeStream.once("drain", writeNumbers);
      return;
    }
  }

  writeStream.end();
}

writeStream.on("finish", () => {
  console.timeEnd("Stream writing");
  console.log("All numbers written successfully.");
});

writeStream.on("error", (err) => {
  console.error("File writing failed:", err);
});

writeNumbers();

import fs from "node:fs";

const fd = fs.openSync("./data.txt", "r");

console.log("File descriptor:", fd);

fs.closeSync(fd);

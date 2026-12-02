import { open } from "node:fs/promises";

const fileHandle = await open("example.txt", "r");

console.log("File descriptor:", fileHandle.fd);

await fileHandle.close();

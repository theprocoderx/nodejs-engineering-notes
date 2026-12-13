import { lookup } from "node:dns/promises";

const result = await lookup("google.com");

console.log(result);

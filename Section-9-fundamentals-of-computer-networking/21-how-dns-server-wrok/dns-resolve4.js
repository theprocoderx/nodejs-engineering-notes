import { resolve4 } from "node:dns/promises";

const addresses = await resolve4("google.com");

console.log(addresses);

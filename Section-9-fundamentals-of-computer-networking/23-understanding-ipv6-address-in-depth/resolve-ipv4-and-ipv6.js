import { lookup } from "node:dns/promises";

const hostname = "google.com";

const addresses = await lookup(hostname, {
  all: true,
});

console.log(addresses);

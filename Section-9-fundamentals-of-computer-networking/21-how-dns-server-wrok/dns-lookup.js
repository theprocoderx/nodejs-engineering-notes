import { resolve4, resolve6 } from "node:dns/promises";

const hostname = "google.com";

async function inspectDNS(hostname) {
  try {
    const [ipv4Addresses, ipv6Addresses] = await Promise.all([
      resolve4(hostname),
      resolve6(hostname),
    ]);

    console.log(`Hostname: ${hostname}`);

    console.log("\nIPv4 addresses:");
    console.log(ipv4Addresses);

    console.log("\nIPv6 addresses:");
    console.log(ipv6Addresses);
  } catch (error) {
    console.error("DNS lookup failed:", error.code, error.message);
  }
}

await inspectDNS(hostname);

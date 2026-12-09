import dns from "node:dns";

dns.lookup("google.com", (error, address, family) => {
  if (error) {
    console.error("DNS lookup failed:", error.message);
    return;
  }

  console.log("IP Address:", address);
  console.log("IP Version:", family);
});

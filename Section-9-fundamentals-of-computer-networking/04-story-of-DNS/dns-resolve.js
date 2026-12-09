import dns from "node:dns";

dns.resolve("google.com", "AAAA", (error, addresses) => {
  if (error) {
    console.error("DNS resolution failed:", error.message);
    return;
  }
  console.log("IPv6 Addresses", addresses);
});

dns.resolve("google.com", "A", (error, addresses) => {
  if (error) {
    console.error("DNS resolution failed:", error.message);
    return;
  }
  console.log("IPv4 Addresses", addresses);
});

dns.resolve4("google.com", (error, addresses) => {
  if (error) {
    console.error("DNS resolution failed:", error.message);
    return;
  }

  console.log("IPv4 Addresses:", addresses);
});

dns.resolve6("google.com", (error, addresses) => {
  if (error) {
    console.error("DNS resolution failed:", error.message);
    return;
  }

  console.log("IPv6 Addresses:", addresses);
});

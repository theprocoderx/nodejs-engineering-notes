// import dgram from "node:dgram"; // UDP
// import net from "node:net"; // TCP
// import http from "node:http";
// import https from "node:https";
// import dns from "node:dns";

import os from "node:os";

// const networkInterface = os.networkInterfaces();
// console.log(networkInterface);



const networkInterfaces = os.networkInterfaces();

for (const [interfaceName, addresses] of Object.entries(networkInterfaces)) {
  for (const address of addresses) {
    if (address.family === "IPv4") {
      console.log({
        interfaceName,
        address: address.address,
        netmask: address.netmask,
        mac: address.mac,
        internal: address.internal,
      });
    }
  }
}


process.stdin.setEncoding("utf8");

process.stdin.on("data", (chunk) => {
  process.stdout.write(`Received: ${chunk}`);
});

process.stdin.on("end", () => {
  console.log("Input completed.");
});

// 2.3 < — Redirect stdin
// So far, we have redirected output.

// But what if we want a Node.js application to read input from a file instead of waiting for terminal input?

// Use <.

// user@DESKTOP-UVPBEK7  15-Piping-and-Redirection-of-Standard-Streams  (master)➜ node 03-stdin-redirection.js < input.txt
// Received: Hello from file.
// Learning Node.js streams.
// Understanding file descriptors.Input completed.

// user@DESKTOP-UVPBEK7  15-Piping-and-Redirection-of-Standard-Streams  (master)➜ node 03-stdin-redirection.js < input.txt > output.txt

// user@DESKTOP-UVPBEK7  15-Piping-and-Redirection-of-Standard-Streams  (master)➜ 

// Node.js reads the file through its standard input stream.

// Notice that the application does not need to know whether the input came from a keyboard or a file.
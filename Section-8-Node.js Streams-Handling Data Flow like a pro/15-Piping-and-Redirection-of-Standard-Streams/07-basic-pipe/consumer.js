let input = "";

process.stdin.setEncoding("utf8");

process.stdin.on("data", (chunk) => {
  input += chunk;
});

process.stdin.on("end", () => {
  const lines = input.split("\n").filter(Boolean);

  for (const line of lines) {
    const user = JSON.parse(line);

    console.log(`User: ${user.name}`);
  }
});


// user@DESKTOP-UVPBEK7  07-basic-pipe  (master)➜ node producer.js | node consumer.js
// User: Anant
// User: Rahul
// User: Aman


// What happened?
// 1. The producer generated JSON data.
// 2. Its stdout was connected to the OS pipe.
// 3. The pipe delivered data to the consumer.
// 4. The consumer received data through process.stdin.
// 5. The consumer parsed the JSON and displayed the results.
// Neither application needed to know the implementation details of the other.
// Important learning
// This is the foundation of composable command-line applications: each program performs one responsibility and communicates through standard streams.

// Production note: The example collects all input before parsing. For large input, use line-by-line processing with readline or an appropriate streaming parser so the entire dataset does not need to stay in memory.
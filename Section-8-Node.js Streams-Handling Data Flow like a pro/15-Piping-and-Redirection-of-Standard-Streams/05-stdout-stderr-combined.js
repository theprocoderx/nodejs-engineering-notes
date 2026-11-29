
console.log("Normal output");
console.error("Error output");


// Redirect standard error to the current destination of standard output.
// Command A
// user@DESKTOP-UVPBEK7  15-Piping-and-Redirection-of-Standard-Streams  (master)➜ node 05-stdout-stderr-combined.js > output.txt 2
// >&1

// Both messages will be written to output.txt.
// Execution:
// 1. FD 1 is redirected to output.txt.
// 2. FD 2 is redirected to the current destination of FD 1.
// 3. Both streams go to output.txt.

// Command B
// user@DESKTOP-UVPBEK7  15-Piping-and-Redirection-of-Standard-Streams  (master)➜ node 05-stdout-stderr-combined.js 2>&1 > output.txt
// Error output
// Execution:
// 1. FD 2 is redirected to the current destination of FD 1 (the original terminal).
// 2. FD 1 is redirected to output.txt.
// 3. FD 2 remains connected to the original terminal.
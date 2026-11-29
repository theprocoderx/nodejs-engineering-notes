// app.js

console.log("Normal output");
console.error("Error output");



//  Redirect standard error to the current destination of standard output.
// Command A
// user@DESKTOP-UVPBEK7  15-Piping-and-Redirection-of-Standard-Streams  (master)➜ node 06-file-descriptor-duplication.js > output.txt 2>&1

// user@DESKTOP-UVPBEK7  15-Piping-and-Redirection-of-Standard-Streams  (master)➜ 

// Both messages will be written to output.txt.
// Execution:
// 1. FD 1 is redirected to output.txt.
// 2. FD 2 is redirected to the current destination of FD 1.
// 3. Both streams go to output.txt.

console.log("Application started");

console.error("Something went wrong");


// 2.4 2> — Redirect stderr
// We previously learned that FD 2 represents standard error.

// The 2> operator redirects it.


// user@DESKTOP-UVPBEK7  15-Piping-and-Redirection-of-Standard-Streams  (master)➜ node 04-stderr-redirection.js 2> errors.txt
// Application started

// Result:
// - Application started appears in the terminal.
// - Something went wrong is written to errors.txt.


// 2.5 2>> — Append stderr
// You can also append error messages:
// user@DESKTOP-UVPBEK7  15-Piping-and-Redirection-of-Standard-Streams  (master)➜ node 04-stderr-redirection.js 2>> errors.txt
// Application started
// This is useful when collecting diagnostic information across multiple executions.
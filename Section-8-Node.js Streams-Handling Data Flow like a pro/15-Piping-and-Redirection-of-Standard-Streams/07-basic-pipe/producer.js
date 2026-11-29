const users = [
  { id: 1, name: "Anant" },
  { id: 2, name: "Rahul" },
  { id: 3, name: "Aman" },
];

for (const user of users) {
  process.stdout.write(`${JSON.stringify(user)}\n`);
}
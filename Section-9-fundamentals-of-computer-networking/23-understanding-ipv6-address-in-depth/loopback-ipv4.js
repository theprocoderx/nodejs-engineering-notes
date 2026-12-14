import { createServer } from 'node:http';

const server = createServer((req, res) => {
  res.end('Hello from IPv4!');
});

server.listen(3000, '127.0.0.1', () => {
  console.log('Server running at http://127.0.0.1:3000');
  console.log(server.address());
});
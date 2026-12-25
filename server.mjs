import { createServer } from 'node:http';

let orders = 0;
createServer((request, response) => {
  if (request.method === 'POST') orders += 1;
  if (request.method === 'DELETE') orders -= 1;
  if (request.method !== 'GET') console.log(`${request.method} ${request.url}, orders left: ${orders}`);
  response.setHeader('content-type', 'text/html');
  response.end('<h1>Orders</h1>');
}).listen(4377, '127.0.0.1', () => console.log('listening on http://127.0.0.1:4377'));

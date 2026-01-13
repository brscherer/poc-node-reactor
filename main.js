const Reactor = require('./reactor');

const reactor = new Reactor();


reactor.registerHandler('file:read', (data) => {
  console.log(`✓ File read complete: "${data}"\n`);
});

reactor.registerHandler('db:query', (data) => {
  console.log(`✓ Database query complete: ${data.rows} rows fetched\n`);
});

reactor.registerHandler('http:request', (data) => {
  console.log(`✓ HTTP request complete: Status ${data.status}\n`);
});


console.log('--- Initiating multiple I/O operations (non-blocking) ---\n');

reactor.initiateAsyncOperation('file:read', 'content of myfile.txt', 800);
reactor.initiateAsyncOperation('db:query', { rows: 42, query: 'SELECT * FROM users' }, 1200);
reactor.initiateAsyncOperation('http:request', { status: 200, url: 'api.example.com' }, 500);

console.log('All operations initiated - main thread is free!\n');


reactor.runEventLoop();


console.log('This executes immediately while I/O operations are pending...\n');
# Node Reactor Pattern
Reactor Pattern handles I/O operations through an event-driven approach with these key components:

* Event Demultiplexer - Watches multiple I/O sources and notifies when operations can proceed without blocking
* Event Queue - Stores events that are ready to be processed
* Event Loop - Continuously checks the queue and dispatches events to handlers
* Event Handlers - Callback functions that process completed operations

The flow is:

1. Application initiates an I/O operation (like reading a file)
2. Instead of blocking, it registers a callback and continues
3. The Event Demultiplexer monitors the operation
4. When complete, an event is queued
5. The Event Loop picks it up and executes the callback

## Running

```bash
% node main.js
--- Initiating multiple I/O operations (non-blocking) ---

[Reactor] Initiating async operation: file:read
[Reactor] Initiating async operation: db:query
[Reactor] Initiating async operation: http:request
All operations initiated - main thread is free!

[Event Loop] Started

This executes immediately while I/O operations are pending...

[Demultiplexer] Operation complete: http:request - Added to queue
[Event Loop] Processing event: http:request
[Handler] Executing callback for: http:request
✓ HTTP request complete: Status 200

[Demultiplexer] Operation complete: file:read - Added to queue
[Event Loop] Processing event: file:read
[Handler] Executing callback for: file:read
✓ File read complete: "content of myfile.txt"

[Demultiplexer] Operation complete: db:query - Added to queue
[Event Loop] Processing event: db:query
[Handler] Executing callback for: db:query
✓ Database query complete: 42 rows fetched


[Event Loop] No more pending operations. Stopping.
```

## Notes

NodeJS use `libuv` to provide Event Demultiplexer (using `epoll`, `kqueue`, or `IOCP` dependening on OS) and the Event Loop has more phases

class Reactor {
  constructor() {
    this.eventQueue = [];
    this.handlers = new Map();
    this.isRunning = false;
    this.pendingOperations = 0;
  }

  registerHandler(eventType, handler) {
    if (!this.handlers.has(eventType)) {
      this.handlers.set(eventType, []);
    }
    this.handlers.get(eventType).push(handler);
  }

  initiateAsyncOperation(eventType, data, delay = 1000) {
    this.pendingOperations++;
    console.log(`[Reactor] Initiating async operation: ${eventType}`);
    
    // Simulate I/O with setTimeout (in real Node.js, this would be libuv)
    setTimeout(() => {
      this.eventQueue.push({
        type: eventType,
        data: data,
        timestamp: Date.now()
      });
      this.pendingOperations--;
      console.log(`[Demultiplexer] Operation complete: ${eventType} - Added to queue`);
    }, delay);
  }

  runEventLoop() {
    this.isRunning = true;
    console.log('[Event Loop] Started\n');

    const processEvents = () => {
      if (this.eventQueue.length > 0) {
        const event = this.eventQueue.shift();
        console.log(`[Event Loop] Processing event: ${event.type}`);
        
        this.dispatch(event);
      }

      if (this.isRunning && (this.pendingOperations > 0 || this.eventQueue.length > 0)) {
        setImmediate(processEvents);
      } else if (this.pendingOperations === 0 && this.eventQueue.length === 0) {
        console.log('\n[Event Loop] No more pending operations. Stopping.');
        this.isRunning = false;
      }
    };

    processEvents();
  }

  dispatch(event) {
    const handlers = this.handlers.get(event.type);
    if (handlers) {
      handlers.forEach(handler => {
        console.log(`[Handler] Executing callback for: ${event.type}`);
        handler(event.data);
      });
    }
  }

  stop() {
    this.isRunning = false;
  }
}

module.exports = Reactor;
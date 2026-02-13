/**
 * Simple event emitter implementation.
 */

class EventEmitter {
  constructor() {
    this._listeners = new Map();
  }

  on(event, listener) {
    if (typeof listener !== "function") {
      throw new TypeError("Listener must be a function");
    }
    if (!this._listeners.has(event)) {
      this._listeners.set(event, []);
    }
    this._listeners.get(event).push({ fn: listener, once: false });
    return this;
  }

  once(event, listener) {
    if (typeof listener !== "function") {
      throw new TypeError("Listener must be a function");
    }
    if (!this._listeners.has(event)) {
      this._listeners.set(event, []);
    }
    this._listeners.get(event).push({ fn: listener, once: true });
    return this;
  }

  emit(event, ...args) {
    const listeners = this._listeners.get(event);
    if (!listeners || listeners.length === 0) return false;
    const toRemove = [];
    for (let i = 0; i < listeners.length; i++) {
      listeners[i].fn(...args);
      if (listeners[i].once) {
        toRemove.push(i);
      }
    }
    for (let i = toRemove.length - 1; i >= 0; i--) {
      listeners.splice(toRemove[i], 1);
    }
    return true;
  }

  off(event, listener) {
    const listeners = this._listeners.get(event);
    if (!listeners) return this;
    const idx = listeners.findIndex((l) => l.fn === listener);
    if (idx !== -1) {
      listeners.splice(idx, 1);
    }
    return this;
  }

  removeAllListeners(event) {
    if (event) {
      this._listeners.delete(event);
    } else {
      this._listeners.clear();
    }
    return this;
  }

  listenerCount(event) {
    const listeners = this._listeners.get(event);
    return listeners ? listeners.length : 0;
  }
}

module.exports = { EventEmitter };

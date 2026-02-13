/**
 * Simple in-memory cache with TTL support.
 */

class Cache {
  constructor(defaultTTL = 60000) {
    this._store = new Map();
    this._defaultTTL = defaultTTL;
  }

  set(key, value, ttl) {
    const expiresAt = Date.now() + (ttl || this._defaultTTL);
    this._store.set(key, { value, expiresAt });
  }

  get(key) {
    const entry = this._store.get(key);
    if (!entry) return undefined;
    if (Date.now() > entry.expiresAt) {
      this._store.delete(key);
      return undefined;
    }
    return entry.value;
  }

  has(key) {
    return this.get(key) !== undefined;
  }

  delete(key) {
    return this._store.delete(key);
  }

  clear() {
    this._store.clear();
  }

  size() {
    this._cleanup();
    return this._store.size;
  }

  keys() {
    this._cleanup();
    return [...this._store.keys()];
  }

  _cleanup() {
    const now = Date.now();
    for (const [key, entry] of this._store) {
      if (now > entry.expiresAt) {
        this._store.delete(key);
      }
    }
  }
}

module.exports = { Cache };

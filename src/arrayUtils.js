/**
 * Array utility functions.
 */

function chunk(arr, size) {
  if (!Array.isArray(arr)) {
    throw new TypeError("Expected an array");
  }
  if (size < 1) {
    throw new RangeError("Chunk size must be at least 1");
  }
  const result = [];
  for (let i = 0; i < arr.length; i += size) {
    result.push(arr.slice(i, i + size));
  }
  return result;
}

function flatten(arr, depth = 1) {
  if (!Array.isArray(arr)) {
    throw new TypeError("Expected an array");
  }
  if (depth < 1) return arr.slice();
  return arr.reduce((acc, val) => {
    if (Array.isArray(val) && depth > 0) {
      acc.push(...flatten(val, depth - 1));
    } else {
      acc.push(val);
    }
    return acc;
  }, []);
}

function unique(arr) {
  if (!Array.isArray(arr)) {
    throw new TypeError("Expected an array");
  }
  return [...new Set(arr)];
}

function groupBy(arr, keyFn) {
  if (!Array.isArray(arr)) {
    throw new TypeError("Expected an array");
  }
  if (typeof keyFn !== "function") {
    throw new TypeError("Expected a function as the second argument");
  }
  return arr.reduce((groups, item) => {
    const key = keyFn(item);
    if (!groups[key]) {
      groups[key] = [];
    }
    groups[key].push(item);
    return groups;
  }, {});
}

function zip(...arrays) {
  if (arrays.length === 0) return [];
  const maxLen = Math.max(...arrays.map((a) => a.length));
  const result = [];
  for (let i = 0; i < maxLen; i++) {
    result.push(arrays.map((a) => a[i]));
  }
  return result;
}

function partition(arr, predicateFn) {
  if (!Array.isArray(arr)) {
    throw new TypeError("Expected an array");
  }
  if (typeof predicateFn !== "function") {
    throw new TypeError("Expected a function as the second argument");
  }
  const pass = [];
  const fail = [];
  for (const item of arr) {
    if (predicateFn(item)) {
      pass.push(item);
    } else {
      fail.push(item);
    }
  }
  return [pass, fail];
}

module.exports = { chunk, flatten, unique, groupBy, zip, partition };

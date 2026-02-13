/**
 * String utility functions.
 */

function capitalize(str) {
  if (typeof str !== "string") {
    throw new TypeError("Expected a string");
  }
  if (str.length === 0) return str;
  return str.charAt(0).toUpperCase() + str.slice(1);
}

function reverseString(str) {
  if (typeof str !== "string") {
    throw new TypeError("Expected a string");
  }
  return str.split("").reverse().join("");
}

function isPalindrome(str) {
  if (typeof str !== "string") {
    throw new TypeError("Expected a string");
  }
  const cleaned = str.toLowerCase().replace(/[^a-z0-9]/g, "");
  return cleaned === cleaned.split("").reverse().join("");
}

function truncate(str, maxLength, suffix = "...") {
  if (typeof str !== "string") {
    throw new TypeError("Expected a string");
  }
  if (maxLength < 0) {
    throw new RangeError("maxLength must be non-negative");
  }
  if (str.length <= maxLength) return str;
  return str.slice(0, maxLength) + suffix;
}

function countWords(str) {
  if (typeof str !== "string") {
    throw new TypeError("Expected a string");
  }
  const trimmed = str.trim();
  if (trimmed.length === 0) return 0;
  return trimmed.split(/\s+/).length;
}

function slugify(str) {
  if (typeof str !== "string") {
    throw new TypeError("Expected a string");
  }
  return str
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, "")
    .replace(/[\s_]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

module.exports = { capitalize, reverseString, isPalindrome, truncate, countWords, slugify };

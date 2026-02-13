/**
 * Input validation functions.
 */

function isEmail(str) {
  if (typeof str !== "string") return false;
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(str);
}

function isURL(str) {
  if (typeof str !== "string") return false;
  try {
    const url = new URL(str);
    return url.protocol === "http:" || url.protocol === "https:";
  } catch {
    return false;
  }
}

function isStrongPassword(password) {
  if (typeof password !== "string") return { valid: false, errors: ["Password must be a string"] };
  const errors = [];
  if (password.length < 8) errors.push("Must be at least 8 characters");
  if (!/[A-Z]/.test(password)) errors.push("Must contain an uppercase letter");
  if (!/[a-z]/.test(password)) errors.push("Must contain a lowercase letter");
  if (!/[0-9]/.test(password)) errors.push("Must contain a digit");
  if (!/[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(password)) {
    errors.push("Must contain a special character");
  }
  return { valid: errors.length === 0, errors };
}

function isInRange(value, min, max) {
  if (typeof value !== "number" || isNaN(value)) return false;
  return value >= min && value <= max;
}

function isValidDate(dateStr) {
  if (typeof dateStr !== "string") return false;
  const date = new Date(dateStr);
  return !isNaN(date.getTime());
}

function sanitizeHTML(str) {
  if (typeof str !== "string") {
    throw new TypeError("Expected a string");
  }
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

module.exports = { isEmail, isURL, isStrongPassword, isInRange, isValidDate, sanitizeHTML };

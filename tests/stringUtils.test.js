const { capitalize, reverseString, isPalindrome } = require("../src/stringUtils");

describe("stringUtils", () => {
  test("capitalize uppercases the first letter", () => {
    expect(capitalize("hello")).toBe("Hello");
  });

  test("reverseString reverses a string", () => {
    expect(reverseString("abc")).toBe("cba");
  });

  test("isPalindrome detects palindromes", () => {
    expect(isPalindrome("racecar")).toBe(true);
    expect(isPalindrome("hello")).toBe(false);
  });
});

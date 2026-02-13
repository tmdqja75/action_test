const { add, subtract, multiply, divide, isPrime } = require("../src/math");

describe("math", () => {
  test("add returns the sum of two numbers", () => {
    expect(add(2, 3)).toBe(5);
    expect(add(-1, 1)).toBe(0);
  });

  test("subtract returns the difference", () => {
    expect(subtract(5, 3)).toBe(2);
  });

  test("multiply returns the product", () => {
    expect(multiply(3, 4)).toBe(12);
  });

  test("divide returns the quotient", () => {
    expect(divide(10, 2)).toBe(5);
  });

  test("isPrime identifies prime numbers", () => {
    expect(isPrime(7)).toBe(true);
    expect(isPrime(4)).toBe(false);
  });
});

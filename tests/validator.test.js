const { isEmail, isURL } = require("../src/validator");

describe("validator", () => {
  test("isEmail validates email addresses", () => {
    expect(isEmail("user@example.com")).toBe(true);
    expect(isEmail("not-an-email")).toBe(false);
  });

  test("isURL validates URLs", () => {
    expect(isURL("https://example.com")).toBe(true);
    expect(isURL("not-a-url")).toBe(false);
  });
});

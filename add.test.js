const { add } = require("./add");

describe("add", () => {
  test("adds 2 + 3 to equal 5", () => {
    expect(add(2, 3)).toBe(5);
  });

  test("handles negative numbers", () => {
    expect(add(-1, -4)).toBe(-5);
  });

  test("adding zero returns the same number", () => {
    expect(add(7, 0)).toBe(7);
  });
});
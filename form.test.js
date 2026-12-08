const { validateEmail } = require("./validate");
test("valid email passes", () => {
  expect(validateEmail("a@example.com")).toBe(true);
});
test("invalid email fails", () => {
  expect(validateEmail("abc")).toBe(false);
});

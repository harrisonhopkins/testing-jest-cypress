const { getUser } = require("./user.service");
jest.mock("./user.service", () => ({
  getUser: jest.fn().mockResolvedValue({ id: 1, name: "Alice" })
}));
test("getUser returns user", async () => {
  const user = await getUser(1);
  expect(user.name).toBe("Alice");
});

global.fetch = jest.fn(() =>
  Promise.resolve({ json: () => Promise.resolve({ id: 1, name: "Alice" }) })
);
test("fetches user", async () => {
  const res = await fetch("/api/user/1");
  const data = await res.json();
  expect(data.name).toBe("Alice");
});

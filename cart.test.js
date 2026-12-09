const { calculateTotal } = require("./checkout");
test("calculates total with tax", () => {
  const cart = [{ price: 100, qty: 1 }, { price: 50, qty: 2 }];
  const { total } = calculateTotal(cart, 0.1);
  expect(total).toBe(220);
});

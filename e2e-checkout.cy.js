describe("Checkout", () => {
  it("completes a purchase", () => {
    cy.visit("/");
    cy.get("[data-test=add-to-cart]").first().click();
    cy.get("[data-test=checkout]").click();
    cy.contains("Order placed").should("be.visible");
  });
});

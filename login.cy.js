describe("Login", () => {
  it("shows login form", () => {
    cy.visit("/login");
    cy.get("input[name=email]").should("exist");
  });
});

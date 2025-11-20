describe("Competence update", () => {
  it("Visit the competence page", () => {
    cy.visit("http://localhost:3000/dashboard/competence");

    cy.get(
      ":nth-child(1) > .overflow-y > .h-\\[42px\\] > :nth-child(2) > .h-\\[38px\\] > .max-h-32 > .justify-center"
    ).click();
    cy.wait(2000);

    cy.get("input[name='title']").type(" updated");
    cy.get("input[type='checkbox']").eq(0).click({ force: true });
    cy.get("select[name='certifier']").select(1); // ou une autre valeur
    cy.get("input[name='internal_code']").clear().type("updated");
    cy.get("input[name='external_code']").clear().type("updated");
    cy.get("input[name='external_url']")
      .clear()
      .type("https://www.francecompetences.fr/updated");
    cy.get("input[name='external_creation_date']").clear().type("2025-02-02");
    cy.get("input[name='external_end_date']").clear().type("2025-12-31");

    cy.get(".w-\\[20px\\]").click({ force: true });
    cy.get(".null > button > .w-6").click({ force: true });
    cy.get(":nth-child(1) > button > .w-6").click();
    cy.wait(200);

    cy.visit("http://localhost:3000/dashboard/competence");
    cy.go("back");
    cy.wait(2000);

    cy.get("input[name='title']").should("include.value", "updated");
    cy.get("input[name='internal_code']").should("include.value", "updated");
    cy.get("input[name='external_code']").should("include.value", "updated");
    cy.get("input[name='external_url']").should(
      "include.value",
      "https://www.francecompetences.fr/updated"
    );

    /* ==== End Competence Update ==== */
  });
});

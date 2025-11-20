describe("competence create", () => {
  it("Visit the login page", () => {
    cy.visit("http://localhost:3000/dashboard/competence");
    /* ==== Generated with Cypress Studio ==== */
    cy.get(".bottom-\\[2rem\\] > .text-uimm-gray-3 > path").click();

    cy.get("input[name='title']").type("Test d'ajout de compétence");
    cy.get("input[type='checkbox']").eq(0).click({ force: true });

    cy.get("select[name='certifier']").select(2);
    cy.get("input[name='internal_code']").type(createRandomString(8));
    cy.get("input[name='external_code']").type(createRandomString(8));
    cy.get("input[name='external_url']").type(
      "https://www.francecompetences.fr/"
    );
    cy.get("input[name='external_creation_date']").type("2025-01-01");
    cy.get("input[name='external_end_date']").type("2025-01-01");
    cy.get("button[type=button]").contains("Ajouter un module").click();

    cy.wait(500);
    cy.get("input[type='checkbox']").eq(4).click({ force: true });
    cy.get("button[type=submit]").contains("Ajouter").click();
    cy.wait(500);

    cy.get(".bg-uimm-white > .p-3").click();
    cy.contains("span", "Test d'ajout de compétence")
      .parentsUntil(".bg-uimm-gray-3")
      .parent()
      .find(" .max-h-32 > .min-w-36 > .hidden > :nth-child(2) > button > .w-5")
      .click({ force: true });
    cy.get("button > .w-6 > path").click();
    cy.contains("span", "Test d'ajout de compétence")
      .parentsUntil(".bg-uimm-gray-3")
      .parent()
      .find(" .max-h-32 > .min-w-36 > .hidden > :nth-child(1) > button > .w-5")
      .click({ force: true });
    cy.get(".grid > .mb-2 > button > .w-5").click();
    cy.contains("span", "Test d'ajout de compétence")
      .parentsUntil(".bg-uimm-gray-3")
      .parent()
      .find(" .max-h-32 > .justify-center")
      .click();
    /* ==== End Cypress Studio ==== */
  });
});

function createRandomString(length = 5) {
  const chars =
    "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
  let result = "";
  for (let i = 0; i < length; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return result;
}

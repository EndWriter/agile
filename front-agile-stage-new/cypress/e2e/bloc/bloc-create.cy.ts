import { createRandomString } from "../../support/utils";

describe("Bloc create", () => {
  it("Visit the bloc page", () => {
    cy.visit("http://localhost:3000/dashboard/bloc");
    /* ==== Generated with Cypress Studio ==== */
    cy.get(".bottom-\\[2rem\\] > .text-uimm-gray-3 > path").click();

    cy.get("input[name='title']").type("Test d'ajout de bloc");

    const randomInternalCode = createRandomString(8);
    cy.get("input[name='rs_code']").type(randomInternalCode);
    cy.get("input[name='internal_code']").type(randomInternalCode);
    cy.get("input[name='external_url']").type(
      "https://www.francecompetences.fr/"
    );
    cy.get("input[name='external_creation_date']").type("2025-01-01");
    cy.get("input[name='external_end_date']").type("2025-01-01");
    cy.get("select[name='certifier']").select(2);

    cy.get("button[type=button]").contains("Ajouter une compétence").click();

    cy.wait(500);
    cy.get("input[type='checkbox']").eq(4).click({ force: true });
    cy.get("button[type=submit]").contains("Ajouter").click();
    cy.wait(500);

    cy.get(".bg-uimm-white > .p-3").click();
    cy.contains("span", "Test d'ajout de bloc")
      .parentsUntil(".bg-uimm-gray-3")
      .parent()
      .find(" .max-h-32 > .min-w-36 > .hidden > :nth-child(2) > button > .w-5")
      .click({ force: true });
    cy.get("button > .w-6 > path").click();
    cy.contains("span", "Test d'ajout de bloc")
      .parentsUntil(".bg-uimm-gray-3")
      .parent()
      .find(" .max-h-32 > .min-w-36 > .hidden > :nth-child(1) > button > .w-5")
      .click({ force: true });
    cy.get(".grid > .mb-2 > button > .w-5").click();
    cy.contains("span", "Test d'ajout de bloc")
      .parentsUntil(".bg-uimm-gray-3")
      .parent()
      .find(" .max-h-32 > .justify-center")
      .click();
    cy.wait(4000);

    // Vérification des champs mis à jour
    cy.get("input[name='title']", { timeout: 10000 }).should(
      "include.value",
      "Test d'ajout de bloc"
    );
    cy.get("input[name='rs_code']").should("include.value", randomInternalCode);
    cy.get("input[name='internal_code']").should(
      "include.value",
      randomInternalCode
    );
    cy.get("select[name='certifier'] option:selected").should(
      "have.text",
      "Union des Industries et Métiers de la Métallurgie (UIMM)"
    );
    cy.get("input[name='external_url']").should(
      "include.value",
      "https://www.francecompetences.fr/"
    );
    /* ==== End Cypress Studio ==== */
  });
});

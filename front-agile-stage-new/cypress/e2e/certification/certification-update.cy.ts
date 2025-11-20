import { createRandomString } from "../../support/utils";

describe("Certification update", () => {
  it("Visit the certification page", () => {
    cy.visit("http://localhost:3000/dashboard/certification");

    // Clique sur la première certification de la liste
    cy.get(
      ":nth-child(1) > .overflow-y > .h-\\[42px\\] > :nth-child(2) > .h-\\[38px\\] > .max-h-32 > .justify-center"
    ).click();
    cy.wait(2000);

    // Mise à jour des champs
    cy.get("input[name='title']").type(" mis à jour");
    cy.get("select[name='certifier']").select(1);
    cy.get("input[name='rs_code']").clear().type("updatedRS");
    cy.get("select[name='public_type']").select(1);

    cy.get("input[name='internal_code']").clear().type("updatedInternal");
    cy.get("input[name='external_url']")
      .clear()
      .type("https://www.francecompetences.fr/certification-updated");
    cy.get("input[name='external_creation_date']").clear().type("2025-03-03");
    cy.get("input[name='external_end_date']").clear().type("2025-11-30");

    // Gestion des blocs liés (si applicable)
    cy.get(".w-\\[20px\\]").click({ force: true }); // Ouvre le menu des blocs
    cy.get(".null > button > .w-6").click({ force: true }); // Action éventuelle (suppression ?)
    cy.get(":nth-child(1) > button > .w-6").click(); // Fermer ou revalider

    cy.wait(200);

    // Recharge pour vérifier la persistance
    cy.visit("http://localhost:3000/dashboard/certification");
    cy.go("back");
    cy.wait(2000);

    // Vérification des champs mis à jour
    cy.get("input[name='title']", { timeout: 10000 }).should(
      "include.value",
      "mis à jour"
    );
    cy.get("input[name='rs_code']").should("include.value", "updatedRS");
    cy.get("select[name='public_type'] option:selected").should(
      "have.text",
      "FI"
    );
    cy.get("input[name='internal_code']").should(
      "include.value",
      "updatedInternal"
    );
    cy.get("input[name='external_url']").should(
      "include.value",
      "https://www.francecompetences.fr/certification-updated"
    );
    cy.get("input[name='external_creation_date']").should(
      "have.value",
      "2025-03-03"
    );
    cy.get("input[name='external_end_date']").should(
      "have.value",
      "2025-11-30"
    );
  });
});

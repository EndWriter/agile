import { createRandomString } from "../../support/utils";

describe("Fiche contractuelle create", () => {
  it("Visit the fiche contractuelle page", () => {
    cy.visit("http://localhost:3000/dashboard/fiche-contractuelle");
    /* ==== Generated with Cypress Studio ==== */
    cy.get(".bottom-\\[2rem\\] > .text-uimm-gray-3 > path").click();
    /* ==== Generated with Cypress Studio ==== */
    cy.get(".mb-2 > .relative").click();
    cy.get(".relative > .mt-1").type("Test d'ajout fiche contractuelle", {
      force: true,
    });
    cy.get(".mr-5 > .mb-2 > .mt-1").select("Bachelor");
    cy.get(":nth-child(2) > .mb-2 > .mt-1").select("FC");
    cy.get(":nth-child(1) > .bg-uimm-blue-1 > .absolute > :nth-child(2)").click(
      { force: true }
    );
    cy.get(".h-auto > .p-3").click();
    cy.get(".null > .group").click();
    cy.get(".gap-2 > .mb-2 > .relative > .mt-1").clear();

    cy.get(".gap-2 > .mb-2 > .relative > .mt-1").type("Nouvelle page 1", {
      force: true,
    });

    cy
      .get(".xl\\:gap-2 > :nth-child(1) > :nth-child(1) > .relative > .mt-1")
      .type("Test titre cadre 1 "),
      { force: true };
    cy.get(
      ":nth-child(1) > :nth-child(2) > .ck-reset > .ck-editor__main > .ck-blurred > .ck-placeholder"
    ).click({ force: true });

    cy.get(
      ".xl\\:gap-2 > :nth-child(2) > :nth-child(1) > .relative > .mt-1"
    ).type("test titre cadre 2");
    cy.get(
      ":nth-child(1) > :nth-child(2) > .ck-reset > .ck-editor__main > .ck > p"
    ).click({ force: true });
    cy.get(".min-h-full").click();
    cy.get(
      ":nth-child(2) > .ck-reset > .ck-editor__main > .ck-blurred > .ck-placeholder"
    )
      .eq(1)
      .click({ force: true });
    cy.get(".w-24 > svg").click({ force: true });
    cy.get(".w-24 > .hidden").click({ force: true });

    cy.get(".space-y-4 > .space-x-4 > :nth-child(1) > .relative > .mt-1").type(
      "Légendre"
    );
    cy.get(":nth-child(2) > .relative > .mt-1").clear();
    cy.get(":nth-child(2) > .relative > .mt-1").type("crédit", { force: true });
    cy.get(":nth-child(5) > .relative > .mt-1").clear();
    cy.get(":nth-child(5) > .relative > .mt-1").type("titre cadre 3", {
      force: true,
    });
    cy.get(".space-x-6 > .p-3").click({ force: true });

    cy.get("span")
      .contains("Test d'ajout fiche contractuelle")
      .first()
      .click({ force: true });
    cy.wait(2000);

    cy.get("span").contains("Nouvelle page 1").first().click({ force: true });
    cy.get("input[name='page_title']").should(
      "include.value",
      "Nouvelle page 1"
    );

    cy.get("input[name='cadre_title_1']").should(
      "include.value",
      "Test titre cadre 1"
    );

    cy.get("input[name='cadre_title_2']").should(
      "include.value",
      "test titre cadre 2"
    );

    cy.get("input[name='legende_image_1']").should("include.value", "Légendre");
    cy.get("input[name='cadre_title_3']").should(
      "include.value",
      "titre cadre 3"
    );

    cy.get("input[name='page_title']").type("Nouvelle page 1 updated");

    cy.get("input[name='cadre_title_1']").type("Test titre cadre 1 updated");

    cy.get("input[name='cadre_title_2']").type("test titre cadre 2 updated");

    cy.get("input[name='legende_image_1']").type("Légendre updated");
    cy.get("input[name='cadre_title_3']").type("test titre cadre 3 updated");

    //Test to add a product
    cy.get("svg.w-3.h-3.text-gray-700").eq(0).click({ force: true });

    cy.get(":nth-child(6) > .px-4 > .absolute").click({ force: true });

    cy.get("button").contains("Ajouter").click({ force: true });

    cy.get("span").contains("Nouvelle page").first().click({ force: true });

    cy.get("input[name='page_title']")
      .eq(1)
      .type("Nouvelle page 2 updated", { force: true });

    cy.get("button[data-test-id=save]").click({ force: true }); // Fermer ou revalider
    // Recharge pour vérifier la persistance
    cy.visit("http://localhost:3000/dashboard/formation");
    cy.go("back");
    cy.wait(2000);

    cy.get("span").contains("Nouvelle page 1").first().click({ force: true });
    cy.get("input[name='page_title']").should("include.value", "updated");

    cy.get("input[name='cadre_title_1']").should("include.value", "updated");

    cy.get("input[name='cadre_title_2']").should("include.value", "updated");

    cy.get("input[name='legende_image_1']").should("include.value", " updated");
    cy.get("input[name='cadre_title_3']").should("include.value", "updated");
    /* ==== Generated with Cypress Studio ==== */

    /* ==== End Cypress Studio ==== */
  });
});

import { createRandomString } from "../../support/utils";

describe("Fiche contractuelle test", () => {
  it("Visit the fiche contractuelle page", () => {
    cy.visit("http://localhost:3000/dashboard/fiche-contractuelle");

    cy.intercept(
      "GET",
      "http://172.19.148.62/api/fiche-contractuelle/view/all/1/"
    ).as("getFicheContractuelle");

    cy.wait("@getFicheContractuelle");
    /* ==== Generated with Cypress Studio ==== */
    cy.get(".gap-2 > .w-5 > path").click();
    cy.wait(300);
    /* ==== Generated with Cypress Studio ==== */
    cy.get(":nth-child(2) > .grid > .flex > .w-3").click();
    cy.wait(500);
    cy.get(":nth-child(2) > .grid > .flex > .w-3").click();
    cy.wait(500);
    cy.get(":nth-child(2) > .grid > .flex > .w-3").click();
    cy.get(".xl\\:justify-aroundx > :nth-child(1) > .flex > .w-3").click();
    cy.wait(500);
    cy.get(":nth-child(1) > :nth-child(1) > .flex > .min-w-32").click();
    cy.wait(500);
    cy.get(":nth-child(1) > :nth-child(1) > .flex > .min-w-32").click();
    cy.wait(500);
    cy.get(":nth-child(2) > :nth-child(1) > .flex > .min-w-32").click();
    cy.wait(500);
    cy.get(":nth-child(2) > :nth-child(1) > .flex > .min-w-32").click();
    cy.wait(500);
    cy.get(":nth-child(3) > :nth-child(1) > .flex > .min-w-32").click();
    cy.wait(500);
    cy.get(":nth-child(3) > :nth-child(1) > .flex > .min-w-32").click();
    cy.wait(500);
    cy.get(".xl\\:justify-aroundx > :nth-child(1) > .fixed").click();
    cy.wait(500);
    cy.get(":nth-child(2) > .flex > .w-3").click();
    cy.wait(500);
    cy.get(":nth-child(1) > :nth-child(1) > .flex > .min-w-32").click();
    cy.wait(500);
    cy.get(":nth-child(1) > :nth-child(1) > .flex > .min-w-32").click();
    cy.wait(500);
    cy.get(":nth-child(2) > :nth-child(1) > .flex > .min-w-32").click();
    cy.wait(500);
    cy.get(":nth-child(2) > :nth-child(1) > .flex > .min-w-32").click();
    cy.wait(500);
    cy.get(":nth-child(3) > :nth-child(1) > .flex > .min-w-32").click();
    cy.wait(500);
    cy.get(":nth-child(3) > :nth-child(1) > .flex > .min-w-32").click();
    cy.wait(500);
    cy.get(".xl\\:justify-aroundx > :nth-child(2) > .fixed").click();
    cy.wait(500);
    cy.get(".xl\\:space-x-12 > :nth-child(1) > .w-3").click();
    cy.wait(500);
    cy.get(".xl\\:space-x-12 > :nth-child(1) > .w-3").click();
    cy.wait(500);
    cy.get(".xl\\:space-x-12 > :nth-child(1) > .w-3").click();
    cy.wait(500);
    cy.get(":nth-child(2) > .relative > .flex > .w-3").click();
    cy.wait(500);
    cy.get(":nth-child(1) > .justify-between > .flex > .\\!text-sm").click();
    cy.wait(500);
    cy.get(":nth-child(2) > .justify-between > .flex > .\\!text-sm").click();
    cy.wait(500);
    cy.get(":nth-child(1) > .justify-between > .flex > .\\!text-sm").click();
    cy.wait(500);
    cy.get(":nth-child(3) > .justify-between > .flex > .\\!text-sm").click();
    cy.wait(500);
    cy.get(":nth-child(3) > .justify-between > .flex > .\\!text-sm").click();
    cy.wait(500);
    cy.get(":nth-child(1) > .justify-between > .flex > .\\!text-sm").click();
    cy.get(".relative > .fixed").click();
    cy.get(".xl\\:hidden > button > .w-5").click();
    cy.get(".text-center > .flex > button > .w-5").click();
    cy.get(".bg-white > .p-2").type("CQPM");
    cy.get(
      ":nth-child(1) > .overflow-y > .h-\\[42px\\] > :nth-child(2) > .h-\\[38px\\] > .max-h-32 > .min-w-36 > .hidden > :nth-child(3) > button > .w-5"
    ).click({ force: true });
    cy.get("button > .w-6").click({ force: true });
    cy.get(
      ":nth-child(1) > .overflow-y > .h-\\[42px\\] > :nth-child(2) > .h-\\[38px\\] > .max-h-32 > .min-w-36 > .hidden > :nth-child(1) > button > .w-5"
    ).click({ force: true });
    cy.get("textarea[name='duplicate_name']").type(createRandomString(8));

    cy.get("button[type='submit']")
      .contains("Dupliquer la fiche contractuelle")
      .click();

    /* ==== End Cypress Studio ==== */
  });
});

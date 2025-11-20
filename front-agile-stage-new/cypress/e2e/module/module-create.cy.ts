import { createRandomString } from "../../support/utils";

describe("Module create", () => {
  it("Visit the login page", () => {
    cy.visit("http://localhost:3000/dashboard/module");
    /* ==== Generated with Cypress Studio ==== */
    cy.get(".bottom-\\[2rem\\] > .text-uimm-gray-3 > path").click();
    cy.get(
      ".h-auto > .bg-uimm-white > .grid > .mb-2.relative > .relative > .mt-1"
    ).clear("T" as any);
    cy.get(
      ".h-auto > .bg-uimm-white > .grid > .mb-2.relative > .relative > .mt-1"
    ).type("Test d'ajout de module");
    cy.get(".grid > :nth-child(2) > .mt-1").select("Technologie");
    cy.get(":nth-child(3) > .relative > .mt-1").clear("t" as any);
    cy.get(":nth-child(3) > .relative > .mt-1").type(createRandomString());
    cy.get(".bg-uimm-white > .space-x-4").click();
    cy.get(":nth-child(2) > .relative > .mt-1").clear();
    cy.get(":nth-child(2) > .relative > .mt-1").type("6");
    cy.get(".ck-content[contenteditable=true]")
      .first()
      .then((el) => {
        // @ts-ignore
        const editor = el[0].ckeditorInstance; // If you're using TS, this is ReturnType<typeof InlineEditor['create']>
        editor.setData("test ajout objectifs");
      });
    cy.wait(1000);

    cy.get(".ck-content[contenteditable=true]")
      .eq(1)
      .then((el) => {
        // @ts-ignore
        const editor = el[0].ckeditorInstance; // If you're using TS, this is ReturnType<typeof InlineEditor['create']>
        editor.setData("test ajout méthode");
      });
    cy.wait(1000);

    cy.get(".ck-content[contenteditable=true]")
      .eq(2)
      .then((el) => {
        // @ts-ignore
        const editor = el[0].ckeditorInstance; // If you're using TS, this is ReturnType<typeof InlineEditor['create']>
        editor.setData("test ajout programme");
      });
    cy.get(".bg-uimm-white > .p-3").click();
    cy.contains("span", "Test d'ajout de module")
      .parentsUntil(".bg-uimm-gray-3")
      .parent()
      .find(" .max-h-32 > .min-w-36 > .hidden > :nth-child(2) > button > .w-5")
      .click({ force: true });
    cy.get("button > .w-6 > path").click();
    cy.contains("span", "Test d'ajout de module")
      .parentsUntil(".bg-uimm-gray-3")
      .parent()
      .find(" .max-h-32 > .min-w-36 > .hidden > :nth-child(1) > button > .w-5")
      .click({ force: true });
    cy.get(".grid > .mb-2 > button > .w-5").click();
    cy.contains("span", "Test d'ajout de module")
      .parentsUntil(".bg-uimm-gray-3")
      .parent()
      .find(" .max-h-32 > .justify-center")
      .click();
    /* ==== End Cypress Studio ==== */
  });
});

describe("Module update", () => {
  it("Visit the login page", () => {
    cy.visit("http://localhost:3000/dashboard/module");

    cy.get(
      ":nth-child(1) > .overflow-y > .h-\\[42px\\] > :nth-child(2) > .h-\\[38px\\] > .max-h-32 > .justify-center"
    ).click();
    cy.wait(5000);
    cy.get(".grid > .mb-2.relative > .relative > .mt-1").type("updated");
    cy.get(".grid > :nth-child(2) > .mt-1").select("Management");

    cy.get(".space-y-4 > :nth-child(2) > .relative > .mt-1").type("updated");
    cy.get(".space-y-4 > :nth-child(2) > .relative > .mt-1").click();
    cy.get(".space-y-4 > .space-x-4").click();
    cy.get(".space-x-4 > :nth-child(2) > .relative > .mt-1").clear();
    cy.get(".space-x-4 > :nth-child(2) > .relative > .mt-1").type("10");
    cy.get(".ck-content[contenteditable=true]")
      .first()
      .then((el) => {
        // @ts-ignore
        const editor = el[0].ckeditorInstance;
        editor.setData("test ajout objectifs udpated");
      });
    cy.get(".ck-content[contenteditable=true]")
      .eq(1)
      .then((el) => {
        // @ts-ignore
        const editor = el[0].ckeditorInstance;
        editor.setData("test ajout méthode udpated");
      });
    cy.get(".ck-content[contenteditable=true]")
      .eq(2)
      .then((el) => {
        // @ts-ignore
        const editor = el[0].ckeditorInstance;
        editor.setData("test ajout programme udpated");
      });
    cy.get(".w-\\[20px\\]").click({ force: true });
    cy.get(".null > button > .w-6").click({ force: true });
    cy.get(":nth-child(1) > button > .w-6").click();
    cy.visit("http://localhost:3000/dashboard/module");
    cy.go("back");
    cy.wait(1000);

    cy.get("input[name='title']").should("include.value", "updated");
    cy.get("input[name='internal_code']").should("include.value", "updated");

    /* ==== End Cypress Studio ==== */
  });
});

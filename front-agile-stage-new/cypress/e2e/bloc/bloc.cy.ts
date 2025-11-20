describe("Bloc test", () => {
  it("Visit the bloc page", () => {
    cy.visit("http://localhost:3000/dashboard/bloc");

    cy.intercept("GET", "http://172.19.148.62/api/blocks/view/all/1/").as(
      "getBlocks"
    );

    cy.wait("@getBlocks");

    /* ==== End Cypress Studio ==== */
    /* ==== Generated with Cypress Studio ==== */
    cy.get(".gap-2 > .w-5").click();
    cy.wait(300);

    cy.get(":nth-child(2) > .grid > .flex > .w-3 > path").click();

    cy.wait(300);
    cy.get(":nth-child(2) > .grid > .flex > .w-3 > path").click();
    cy.wait(300);
    cy.wait(300);
    cy.get(":nth-child(2) > .grid > .flex > .w-3").click();
    cy.wait(300);
    cy.wait(300);
    cy.wait(300);
    cy.get(".xl\\:justify-aroundx > .relative > .flex > .w-3").click();
    cy.get(":nth-child(1) > .justify-between > .flex > .font-semibold").click();
    cy.wait(300);
    cy.get(".overflow-y-auto > ul > :nth-child(2)").click();
    cy.wait(300);
    cy.get(":nth-child(1) > .justify-between > .flex > .font-semibold").click();
    cy.wait(300);
    cy.get(":nth-child(2) > .justify-between > .flex > .font-semibold").click();
    cy.wait(300);
    cy.get(".relative > .fixed").click();
    cy.wait(300);
    cy.get(".xl\\:space-x-12 > :nth-child(1) > .w-3").click();
    cy.wait(300);
    cy.get(".xl\\:space-x-12 > :nth-child(1) > .w-3").click();
    cy.get(".xl\\:space-x-12 > :nth-child(1) > .w-3 > path").click();
    cy.wait(300);
    cy.get(':nth-child(2) > [width="24"]').click();
    cy.get(':nth-child(2) > [width="24"]').click();
    cy.wait(300);
    cy.get(':nth-child(2) > [width="24"]').click();
    cy.get(":nth-child(2) > .relative > .flex > .w-3").click();
    cy.wait(300);
    cy.get(":nth-child(2) > .justify-between > .flex > .\\!text-sm").click();
    cy.get(":nth-child(2) > .justify-between > .flex > .\\!text-sm").click();
    cy.wait(300);
    cy.get(":nth-child(2) > .justify-between > .flex > .\\!text-sm").click();
    cy.wait(300);
    cy.get(":nth-child(3) > .justify-between > .flex > .\\!text-sm").click();
    cy.wait(300);
    cy.get(":nth-child(1) > .justify-between > .flex > .\\!text-sm").click();
    cy.wait(300);
    cy.get(":nth-child(4) > .justify-between > .flex > .\\!text-sm").click();
    cy.wait(300);
    cy.get(":nth-child(4) > .justify-between > .flex > .\\!text-sm").click();
    cy.wait(300);
    cy.get(".relative > .fixed").click();
    cy.get(".text-center > .flex > button > .w-5").click();
    cy.get(
      '.xl\\:hidden > button > .w-5 > [d="M19 6.41 17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"]'
    ).click();
    cy.get(
      ":nth-child(1) > .overflow-y > .h-\\[42px\\] > :nth-child(2) > .h-\\[38px\\] > .max-h-32 > .min-w-36 > .hidden > :nth-child(2) > button > .w-5"
    ).click({ force: true });
    cy.get("button > .w-6").click({ force: true });
    /* ==== End Cypress Studio ==== */
  });
});

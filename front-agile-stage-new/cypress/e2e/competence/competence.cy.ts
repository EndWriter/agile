describe("Competence test", () => {
  it("Visit the competence page", () => {
    cy.visit("http://localhost:3000/dashboard/competence");

    cy.intercept("GET", "http://172.19.148.62/api/skills/view/all/1/").as(
      "getCompetences"
    );

    cy.wait("@getCompetences");

    // cy.get("button").last().click();
    /* ==== Generated with Cypress Studio ==== */

    /* ==== End Cypress Studio ==== */
    /* ==== Generated with Cypress Studio ==== */
    cy.get(".gap-2 > .w-5 > path").click();
    cy.wait(300);

    cy.get(":nth-child(2) > .grid > .flex > .w-3 > path").click();
    cy.wait(300);

    cy.get(".xl\\:hidden > button > .w-5").click();
    cy.wait(300);

    cy.get(".gap-2 > .w-5").click();
    cy.get(":nth-child(2) > .grid > .flex > .w-3").click();
    cy.get(".xl\\:hidden > button > .w-5").click();
    cy.get(".gap-2 > .w-5 > path").click();
    cy.wait(300);

    cy.get(":nth-child(2) > .grid > .flex").click();
    cy.wait(300);

    cy.get(":nth-child(2) > .grid > .flex > .w-3").click();
    cy.wait(300);

    cy.get(
      ':nth-child(1) > .relative > .flex > .w-3 > [d="m7 10 5 5 5-5z"]'
    ).click();
    cy.get(":nth-child(1) > .justify-between > .flex > .font-semibold").click();
    cy.get(":nth-child(1) > .justify-between > .flex > .font-semibold").click();
    cy.get("ul > :nth-child(2) > .justify-between").click();
    cy.get("ul > :nth-child(2) > .justify-between").click();
    cy.wait(300);

    cy.get(":nth-child(3) > .justify-between > .flex > .font-semibold").click();

    cy.wait(300);

    cy.get(":nth-child(3) > .justify-between > .flex > .font-semibold").click();
    cy.get(".relative > .fixed").click();
    cy.wait(300);

    cy.get(
      '.xl\\:ml-6 > .xl\\:justify-end > :nth-child(1) > [width="24"]'
    ).click();
    cy.wait(300);

    cy.get(
      '.xl\\:ml-6 > .xl\\:justify-end > :nth-child(1) > [width="24"]'
    ).click();
    cy.get(
      '.xl\\:ml-6 > .xl\\:justify-end > :nth-child(1) > [width="24"]'
    ).click();
    cy.get(".xl\\:w-26 > .relative > .flex > .w-3").click();
    cy.get(":nth-child(1) > .justify-between > .flex > .font-semibold").click();
    cy.wait(300);

    cy.get(":nth-child(1) > .justify-between > .flex > .font-semibold").click();
    cy.get(":nth-child(2) > .justify-between > .flex > .font-semibold").click();
    cy.wait(300);

    cy.get(":nth-child(2) > .justify-between > .flex > .font-semibold").click();
    cy.wait(300);

    cy.get(":nth-child(2) > .justify-between > .flex > .font-semibold").click();
    cy.get(":nth-child(2) > .justify-between > .flex > .font-semibold").click();
    cy.wait(300);

    cy.get(":nth-child(2) > .justify-between > .flex > .font-semibold").click();
    cy.get(":nth-child(2) > .justify-between > .flex > .font-semibold").click();
    cy.wait(300);

    cy.get(":nth-child(3) > .justify-between > .flex > .font-semibold").click();
    cy.wait(300);

    cy.get(":nth-child(3) > .justify-between > .flex > .font-semibold").click();
    cy.get(".relative > .fixed").click();
    cy.get(".xl\\:space-x-12 > :nth-child(1) > .w-3 > path").click();
    cy.wait(300);

    cy.get(".xl\\:space-x-12 > :nth-child(1) > .w-3 > path").click();
    cy.wait(300);

    cy.get(".xl\\:space-x-12 > :nth-child(1) > .w-3 > path").click();
    cy.get(
      ".xl\\:space-x-12 > :nth-child(2) > .relative > .flex > .w-3"
    ).click();
    cy.wait(300);

    cy.get(".rounded-lg > ul > :nth-child(1)").click();
    cy.get(".rounded-lg > ul > :nth-child(1)").click();
    cy.wait(300);

    cy.get(":nth-child(2) > .justify-between > .flex > .\\!text-sm").click();
    cy.get(":nth-child(2) > .justify-between > .flex > .\\!text-sm").click();
    cy.wait(300);

    cy.get(":nth-child(3) > .justify-between > .flex > .\\!text-sm").click();
    cy.get(":nth-child(3) > .justify-between > .flex > .\\!text-sm").click();
    cy.wait(300);

    cy.get(":nth-child(4) > .justify-between > .flex > .\\!text-sm").click();
    cy.get(":nth-child(4) > .justify-between > .flex > .\\!text-sm").click();
    cy.wait(300);

    cy.get(":nth-child(2) > .justify-between > .flex > .\\!text-sm").click();
    cy.get(".relative > .fixed").click();
    cy.wait(300);

    cy.get(".lg\\:px-4").click({ force: true });
    cy.get(".xl\\:hidden > button > .w-5").click();
    cy.get(
      '[d="M439.168 439.168l-55.165 55.164-55.164-55.164-60.34 60.339 55.163 55.164-55.163 55.164 60.34 60.339 55.164-55.164 55.165 55.164 60.339-60.339-55.164-55.164 55.164-55.164-60.339-60.339z"]'
    ).click();
    cy.wait(300);

    cy.get(
      ":nth-child(1) > .overflow-y > .h-\\[42px\\] > :nth-child(2) > .h-\\[38px\\] > .max-h-32 > .min-w-36 > .hidden > :nth-child(2) > button > .w-5"
    ).click({ force: true });
    cy.get("button > .w-6").click({ force: true });
    cy.wait(300);

    cy.get(
      ":nth-child(1) > .overflow-y > .h-\\[42px\\] > :nth-child(2) > .h-\\[38px\\] > .max-h-32 > .min-w-36 > .hidden > :nth-child(1) > button > .w-5 > path"
    ).click({ force: true });
    cy.get(".grid > .mb-2 > button > .w-5").click({ force: true });
    /* ==== End Cypress Studio ==== */
  });
});

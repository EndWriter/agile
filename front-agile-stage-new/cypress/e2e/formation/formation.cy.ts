describe("Formation test", () => {
  it("Visit the formation page", () => {
    cy.visit("http://localhost:3000/dashboard/formation");

    cy.intercept("GET", "http://172.19.148.62/api/formations/view/all/1/").as(
      "getFormations"
    );

    cy.wait("@getFormations");
    /* ==== Generated with Cypress Studio ==== */
    cy.get(".gap-2 > .w-5 > path").click();
    cy.wait(300);

    cy.get(":nth-child(2) > .grid > :nth-child(1) > .w-3").click();
    cy.wait(300);

    cy.get(":nth-child(2) > .grid > :nth-child(1) > .w-3").click();
    cy.wait(300);

    cy.get(":nth-child(2) > .grid > :nth-child(1) > .w-3").click();
    cy.wait(300);

    cy.get(
      ":nth-child(2) > .grid > :nth-child(2) > .relative > .flex > .w-3"
    ).click();
    cy.wait(300);

    cy.get(".relative > .fixed").click();
    cy.get(':nth-child(2) > .grid > :nth-child(2) > [width="24"]').click();
    cy.wait(300);

    cy.get(':nth-child(2) > .grid > :nth-child(2) > [width="24"]').click();
    cy.get(':nth-child(2) > .grid > :nth-child(2) > [width="24"]').click();
    cy.wait(300);

    cy.get('.xl\\:ml-2 > [width="24"]').click();
    cy.get('.xl\\:ml-2 > [width="24"]').click();
    cy.wait(300);
    cy.wait(300);

    cy.get('.xl\\:ml-2 > [width="24"]').click();
    cy.get(".xl\\:ml-2 > .relative > .flex > .w-3").click();
    cy.wait(300);

    cy.get(":nth-child(1) > .justify-between > .flex > .\\!text-sm").click();
    cy.wait(300);

    cy.get(":nth-child(1) > .justify-between > .flex > .\\!text-sm").click();
    cy.wait(300);

    cy.get(":nth-child(2) > .justify-between > .flex > .\\!text-sm").click();
    cy.wait(300);

    cy.get(":nth-child(2) > .justify-between > .flex > .\\!text-sm").click();
    cy.get(":nth-child(3) > .justify-between > .flex > .\\!text-sm").click();
    cy.wait(300);

    cy.get(":nth-child(3) > .justify-between > .flex > .\\!text-sm").click();
    cy.get(":nth-child(4) > .justify-between > .flex > .\\!text-sm").click();
    cy.wait(300);

    cy.get(":nth-child(2) > .justify-between > .flex > .\\!text-sm").click();
    cy.wait(300);

    cy.get(":nth-child(2) > .justify-between > .flex > .\\!text-sm").click();
    cy.wait(300);

    cy.get(":nth-child(4) > .justify-between > .flex > .\\!text-sm").click();
    cy.get(".relative > .fixed").click();
    cy.wait(300);

    cy.get(".xl\\:justify-aroundx > :nth-child(1) > .relative > .flex").click();
    cy.get(":nth-child(1) > .justify-between > .flex > .\\!text-sm").click();
    cy.wait(300);

    cy.get(":nth-child(1) > .justify-between > .flex > .\\!text-sm").click();
    cy.wait(300);

    cy.get(":nth-child(2) > .justify-between > .flex > .\\!text-sm").click();
    cy.wait(300);

    cy.get(":nth-child(2) > .justify-between > .flex > .\\!text-sm").click();
    cy.wait(300);

    cy.get(":nth-child(3) > .justify-between > .flex > .\\!text-sm").click();
    cy.wait(300);

    cy.get(":nth-child(3) > .justify-between > .flex > .\\!text-sm").click();
    cy.wait(300);

    cy.get(".relative > .fixed").click();
    cy.get('.xl\\:justify-aroundx > :nth-child(1) > [width="24"]').click();
    cy.wait(300);

    cy.get(
      '.xl\\:justify-aroundx > :nth-child(1) > [width="24"] > path'
    ).click();
    cy.wait(300);

    cy.get(
      '.xl\\:justify-aroundx > :nth-child(1) > [width="24"] > path'
    ).click();
    cy.get(".xl\\:justify-aroundx > :nth-child(2) > .flex > .w-3").click();
    cy.wait(300);

    cy.get(":nth-child(1) > :nth-child(1) > .flex > .min-w-32").click();
    cy.wait(300);

    cy.get(":nth-child(1) > :nth-child(1) > .flex > .min-w-32").click();
    cy.wait(300);

    cy.get(":nth-child(2) > :nth-child(1) > .flex > .min-w-32").click();
    cy.wait(300);

    cy.get(":nth-child(2) > :nth-child(1) > .flex > .min-w-32").click();
    cy.wait(300);

    cy.get(":nth-child(3) > :nth-child(1) > .flex > .min-w-32").click();
    cy.wait(300);

    cy.get(":nth-child(3) > :nth-child(1) > .flex > .min-w-32").click();
    cy.wait(300);

    cy.get(".xl\\:justify-aroundx > :nth-child(2) > .fixed").click();
    cy.get(".xl\\:w-26 > .relative > .flex > .font-normal").click();
    cy.wait(300);

    cy.get(":nth-child(1) > .justify-between > .flex > .font-semibold").click();
    cy.wait(300);

    cy.get(":nth-child(1) > .justify-between > .flex > .font-semibold").click();
    cy.wait(300);

    cy.get(":nth-child(2) > .justify-between > .flex > .font-semibold").click();
    cy.wait(300);

    cy.get(":nth-child(3) > .justify-between > .flex > .font-semibold").click();
    cy.wait(300);

    cy.get(":nth-child(4) > .justify-between > .flex > .font-semibold").click();
    cy.wait(300);

    cy.get(":nth-child(4) > .justify-between > .flex > .font-semibold").click();
    cy.get(".relative > .fixed").click();
    cy.wait(300);

    cy.get('.xl\\:w-26 > [width="24"]').click();
    cy.wait(300);

    cy.get('.xl\\:w-26 > [width="24"]').click();
    cy.wait(300);

    cy.get('.xl\\:w-26 > [width="24"]').click();
    cy.get(".xl\\:ml-6 > .xl\\:justify-end > :nth-child(2) > .flex").click();
    cy.wait(300);

    cy.get(":nth-child(1) > .justify-between > .flex > .\\!text-sm").click();
    cy.wait(300);

    cy.get(":nth-child(1) > .justify-between > .flex > .\\!text-sm").click();
    cy.wait(300);

    cy.get(".xl\\:justify-end > :nth-child(2) > .fixed").click();
    cy.wait(300);

    cy.get(".xl\\:space-x-12 > :nth-child(1) > .w-3").click();
    cy.wait(300);

    cy.get(".xl\\:space-x-12 > :nth-child(1) > .w-3 > path").click();
    cy.wait(300);

    cy.get(".xl\\:space-x-12 > :nth-child(1) > .w-3 > path").click();
    cy.wait(300);

    cy.get(".xl\\:space-x-12 > :nth-child(2)").click();
    cy.wait(300);

    cy.get(".xl\\:space-x-12 > :nth-child(2) > .relative > .flex").click();
    cy.wait(300);

    cy.get(":nth-child(1) > .justify-between > .flex > .\\!text-sm").click();
    cy.wait(300);

    cy.get(":nth-child(1) > .justify-between > .flex > .\\!text-sm").click();
    cy.wait(300);

    cy.get(":nth-child(2) > .justify-between > .flex > .\\!text-sm").click();
    cy.wait(300);

    cy.get(":nth-child(2) > .justify-between > .flex > .\\!text-sm").click();
    cy.wait(300);

    cy.get(":nth-child(2) > .justify-between > .flex > .\\!text-sm").click();
    cy.wait(300);

    cy.get(":nth-child(3) > .justify-between > .flex > .\\!text-sm").click();
    cy.wait(300);

    cy.get(".relative > .fixed").click({
      force: true,
    });
    cy.wait(300);

    cy.get('.xl\\:space-x-12 > :nth-child(2) > [width="24"]').click({
      force: true,
    });
    cy.wait(300);

    cy.get(".xl\\:fixed").click({
      force: true,
    });
    cy.get(".xl\\:hidden > button > .w-5").click({
      force: true,
    });
    cy.wait(300);

    cy.get(
      '[d="M439.168 439.168l-55.165 55.164-55.164-55.164-60.34 60.339 55.163 55.164-55.163 55.164 60.34 60.339 55.164-55.164 55.165 55.164 60.339-60.339-55.164-55.164 55.164-55.164-60.339-60.339z"]'
    ).click({
      force: true,
    });
    cy.wait(5000);

    cy.get(
      ":nth-child(1) > .overflow-y > .border-dashed > :nth-child(2) > .bg-uimm-gray-3 > .max-h-32 > .min-w-36 > .hidden > :nth-child(3) > button > .w-5"
    ).click({
      force: true,
    });
    cy.wait(300);

    cy.get("button > .w-6 > path").click({
      force: true,
    });
    cy.wait(300);

    cy.get(
      ":nth-child(1) > .overflow-y > .border-dashed > :nth-child(2) > .bg-uimm-gray-3 > .max-h-32 > .min-w-36 > .hidden > :nth-child(2) > button > .w-5"
    ).click({
      force: true,
    });
    cy.wait(300);

    cy.get(".grid > .mb-2 > button > .w-5").click({
      force: true,
    });
    cy.get(
      ":nth-child(1) > .overflow-y > .border-dashed > :nth-child(2) > .bg-uimm-gray-3 > .max-h-32 > .min-w-36 > .hidden > :nth-child(4) > button > .w-5"
    ).click({
      force: true,
    });
    cy.get(".grid > .mt-1").click({
      force: true,
    });
    cy.get(".grid > .justify-center > .p-3").click({
      force: true,
    });
    /* ==== End Cypress Studio ==== */
  });
});

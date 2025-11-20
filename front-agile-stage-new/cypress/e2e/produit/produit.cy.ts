describe("Produit test", () => {
  it("Visit the Produit page", () => {
    cy.visit("http://localhost:3000/dashboard/produit");

    cy.intercept("GET", "http://172.19.148.62/api/products/view/all/1/").as(
      "getProduits"
    );

    cy.wait("@getProduits");
    /* ==== Generated with Cypress Studio ==== */
    cy.get(".gap-2 > .w-5 > path").click();
    cy.wait(300);
    /* ==== Generated with Cypress Studio ==== */
    cy.get(
      ':nth-child(2) > .grid > :nth-child(1) > [width="24"] > path'
    ).click();
    cy.wait(500);
    cy.get(
      ':nth-child(2) > .grid > :nth-child(1) > [width="24"] > path'
    ).click();
    cy.wait(500);
    cy.get(':nth-child(2) > .grid > :nth-child(1) > [width="24"]').click();

    cy.wait(500);
    cy.get(
      ":nth-child(2) > .grid > :nth-child(1) > .relative > .flex > .w-3"
    ).click();

    cy.wait(500);
    cy.get(":nth-child(1) > .justify-between > .flex > .\\!text-sm").click();

    cy.wait(500);
    cy.get(":nth-child(1) > .justify-between > .flex > .\\!text-sm").click();

    cy.wait(500);
    cy.get(":nth-child(2) > .justify-between > .flex > .\\!text-sm").click();
    cy.wait(500);
    cy.get(":nth-child(2) > .justify-between > .flex > .\\!text-sm").click();
    cy.wait(500);
    cy.get(".rounded-lg > ul > :nth-child(3)").click();
    cy.wait(500);
    cy.get(".rounded-lg > ul > :nth-child(3)").click();
    cy.wait(500);
    cy.get(".relative > .fixed").click();
    cy.wait(500);
    cy.get(".xl\\:ml-2 > .relative > .flex > .w-3").click();
    cy.wait(500);
    cy.get(":nth-child(1) > .justify-between > .flex > .\\!text-sm").click();
    cy.wait(500);
    cy.get(":nth-child(1) > .justify-between > .flex > .\\!text-sm").click();
    cy.wait(500);
    cy.wait(500);
    cy.get(".rounded-lg > ul > :nth-child(2)").click();
    cy.wait(500);
    cy.get(".rounded-lg > ul > :nth-child(2)").click();
    cy.wait(500);
    cy.get(".rounded-lg > ul > :nth-child(3)").click();
    cy.get(":nth-child(3) > .justify-between > .flex > .\\!text-sm").click();
    cy.wait(500);
    cy.get(":nth-child(4) > .justify-between > .flex > .\\!text-sm").click();
    cy.wait(500);
    cy.get(":nth-child(4) > .justify-between > .flex > .\\!text-sm").click();
    cy.get(".relative > .fixed").click();
    cy.wait(500);
    cy.get('.xl\\:ml-2 > [width="24"] > path').click();
    cy.get('.xl\\:ml-2 > [width="24"] > path').click();
    cy.wait(500);
    cy.get('.xl\\:ml-2 > [width="24"]').click();
    cy.get(
      ".xl\\:justify-aroundx > :nth-child(1) > .relative > .flex > .w-3"
    ).click();
    cy.wait(500);
    cy.get(":nth-child(1) > .justify-between > .flex > .\\!text-sm").click();
    cy.get(":nth-child(1) > .justify-between > .flex > .\\!text-sm").click();
    cy.wait(500);
    cy.get(":nth-child(2) > .justify-between > .flex > .\\!text-sm").click();
    cy.wait(500);
    cy.get(":nth-child(2) > .justify-between > .flex > .\\!text-sm").click();
    cy.wait(500);
    cy.get(":nth-child(3) > .justify-between > .flex > .\\!text-sm").click();
    cy.wait(500);
    cy.get(":nth-child(3) > .justify-between > .flex > .\\!text-sm").click();
    cy.get(".relative > .fixed").click();
    cy.wait(500);
    cy.get(".xl\\:justify-aroundx > :nth-child(2) > .flex").click();
    cy.get(":nth-child(1) > :nth-child(1) > .flex > .min-w-32").click();
    cy.wait(500);
    cy.get(":nth-child(1) > :nth-child(1) > .flex > .min-w-32").click();
    cy.get(":nth-child(2) > :nth-child(1) > .flex > .min-w-32").click();
    cy.wait(500);
    cy.get(":nth-child(2) > :nth-child(1) > .flex > .min-w-32").click();
    cy.get(":nth-child(3) > :nth-child(1) > .flex > .min-w-32").click();
    cy.wait(500);
    cy.get(":nth-child(3) > :nth-child(1) > .flex > .min-w-32").click();
    cy.get(".xl\\:justify-aroundx > :nth-child(2) > .fixed").click();
    cy.wait(500);
    cy.get(".xl\\:w-26 > .relative > .flex > .w-3").click();
    cy.get(":nth-child(1) > .justify-between > .flex > .font-semibold").click();
    cy.wait(500);
    cy.get(":nth-child(2) > .justify-between > .flex > .font-semibold").click();
    cy.get(":nth-child(3) > .justify-between > .flex > .font-semibold").click();
    cy.wait(500);
    cy.get(".relative > .fixed").click();
    cy.get('.xl\\:w-26 > [width="24"] > path').click();
    cy.wait(500);
    cy.get('.xl\\:w-26 > [width="24"] > path').click();
    cy.get('.xl\\:w-26 > [width="24"] > path').click();
    cy.wait(500);
    cy.get(".xl\\:w-26 > .relative > .flex > .w-3").click();
    cy.get(".rounded-lg > ul > :nth-child(3)").click();
    cy.wait(500);
    cy.get(".relative > .fixed").click();
    cy.wait(500);
    cy.get(".xl\\:justify-end > :nth-child(2) > .flex > .w-3").click();
    cy.wait(500);
    cy.wait(500);
    cy.get(":nth-child(1) > .justify-between > .flex > .\\!text-sm").click();
    cy.wait(500);
    cy.get(":nth-child(1) > .justify-between > .flex > .\\!text-sm").click();
    cy.wait(500);
    cy.get(".xl\\:justify-end > :nth-child(2) > .fixed").click();
    cy.wait(500);
    cy.get(".xl\\:ml-6 > .relative > .flex > .w-3").click();
    cy.wait(500);
    cy.get("ul > :nth-child(3) > .justify-between").click();
    cy.wait(500);
    cy.get("ul > :nth-child(3) > .justify-between").click();
    cy.wait(500);
    cy.get(":nth-child(2) > .justify-between").eq(0).click();
    cy.wait(500);
    cy.get("ul > :nth-child(2) > .justify-between").click();
    cy.wait(500);
    cy.get("ul > :nth-child(1) > .justify-between").click();
    cy.wait(500);
    cy.get("ul > :nth-child(1) > .justify-between").click();
    cy.wait(500);
    cy.get(".relative > .fixed").click();
    cy.wait(500);
    cy.get('.xl\\:ml-6 > [width="24"]').click();
    cy.wait(500);
    cy.get('.xl\\:ml-6 > [width="24"]').click();
    cy.wait(500);
    cy.get('.xl\\:ml-6 > [width="24"] > path').click();
    cy.wait(500);
    cy.get(".xl\\:space-x-12 > :nth-child(1) > .w-3").click();
    cy.wait(500);
    cy.get(".xl\\:space-x-12 > :nth-child(1) > .w-3").click();
    cy.wait(500);
    cy.get(".xl\\:space-x-12 > :nth-child(1) > .w-3 > path").click();
    cy.wait(500);
    cy.get(".xl\\:space-x-12 > :nth-child(2) > .relative > .flex").click();
    cy.wait(500);
    cy.wait(500);
    cy.get(".rounded-lg > ul > :nth-child(3)").click();
    cy.wait(500);
    cy.get(".relative > .fixed").click();
    cy.wait(500);
    cy.get(".xl\\:hidden > button > .w-5").click();
    cy.get(".text-center > .flex > button > .w-5").click();
    cy.wait(5000);

    // cy.get(
    //   ":nth-child(1) > .overflow-y > .border-dashed > :nth-child(2) > .bg-uimm-gray-3 > .max-h-32 > .min-w-36 > .hidden > :nth-child(3) > button > .w-5"
    // ).click({ force: true });
    cy.get("button > .w-6").click({ force: true });
    // cy.get(
    //   ":nth-child(1) > .overflow-y > .border-dashed > :nth-child(2) > .bg-uimm-gray-3 > .max-h-32 > .min-w-36 > .hidden > :nth-child(4) > button > .w-5"
    // ).click({ force: true });
    cy.get(".grid > .mt-1").click({ force: true });
    cy.get('textarea[name="signalement"]').type("test");
    cy.get(".grid > .justify-center > .p-3").click({ force: true });
    cy.get(
      ":nth-child(1) > .overflow-y > .border-dashed > :nth-child(2) > .bg-uimm-gray-3 > .max-h-32 > .min-w-36 > .hidden > :nth-child(2) > button > .w-5"
    ).click({ force: true });
    cy.get(".grid > .mb-2 > button > .w-5").click({ force: true });
    cy.get(".bg-white > .p-2").type("Projet profes");

    cy.get(
      '[d="M266.883 239.36c-21.76-28.16-1.707-68.693 33.707-68.693h593.495c35.413 0 55.467 40.533 33.707 68.693-86.187 110.507-244.907 315.307-244.907 315.307v256c0 23.467-19.2 42.667-42.667 42.667h-85.333c-23.467 0-42.667-19.2-42.667-42.667v-34.372c-37.705 21.858-81.502 34.372-128.218 34.372-141.385 0-256-114.615-256-256 0-119.1 81.33-219.202 191.482-247.801-19.006-24.409-36.998-47.503-52.599-67.506zM810.884 256h-426.668l35.784 45.178c100.564 14.153 182.368 86.735 209.974 182.312l180.911-227.49zM384 725.333c94.255 0 170.667-76.412 170.667-170.667s-76.412-170.667-170.667-170.667c-94.257 0-170.667 76.412-170.667 170.667s76.41 170.667 170.667 170.667z"]'
    ).click({ force: true });

    /* ==== End Cypress Studio ==== */
  });
});

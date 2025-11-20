import { createRandomString } from "../../support/utils";

describe("Produit update", () => {
  it("update the produit page", () => {
    const productTitle = "Test d'ajout de produit updated";

    cy.visit("http://localhost:3000/dashboard/produit");
    /* ==== Generated with Cypress Studio ==== */
    cy.get(".gap-2 > .w-5 > path").click();
    cy.wait(2000);

    cy.get(".xl\\:space-x-12 > :nth-child(2) > .relative > .flex").click();
    cy.wait(2000);

    cy.get(".rounded-lg > ul > :nth-child(2)").click();
    cy.get(".relative > .fixed").click();
    cy.get(
      '.xl\\:hidden > button > .w-5 > [d="M19 6.41 17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"]'
    ).click();

    // Click on the first product to edit
    cy.get(
      ":nth-child(1) > .overflow-y > .h-\\[42px\\] > :nth-child(2) > .h-\\[38px\\] > .max-h-32 > .justify-center"
    ).click();
    cy.wait(10000);

    // Update basic information
    cy.get("input[name='title']").clear().type(productTitle);
    cy.get("input[name='short_title']").clear().type(productTitle);

    // Update pricing and administrative information
    cy.get("select[name='price_type']").select(1);

    cy.get("input[name='selling_price']")
      .type("{selectall}")
      .type(`20`, { force: true });

    cy.get("input[name='product_margin']")
      .type("{selectall}")
      .type(`15`, { force: true });

    cy.get("select[name='admin_site']").select(1);
    cy.get("select[name='public_type']").select(1);

    cy.get("input[name='product_tva']")
      .type("{selectall}")
      .type(`15`, { force: true });

    cy.get("select[name='product_contacts']").select(2);

    // Update funders
    cy.get("input[name='search_name_input']").eq(0).click({ force: true });
    cy.get("li.option").contains("Autre").click({ force: true });
    cy.get("body").click({ force: true });

    // Update rich text content areas
    for (let i = 0; i < 7; i++) {
      cy.get(".ck-content[contenteditable=true]")
        .eq(i)
        .then((el) => {
          // @ts-ignore
          const editor = el[0].ckeditorInstance;
          editor.setData("test ajout element updated");
        });
      cy.wait(500);
    }

    // Update teaching modalities
    cy.get("input[name='search_name_input']").eq(1).click({ force: true });
    cy.get("li.option").contains("Distanciel").click({ force: true });
    cy.get("body").click({ force: true });

    cy.get("input[name='product_success_rate']")
      .type("{selectall}", { force: true })
      .type(`25`, { force: true });

    cy.get("input[name='product_professionnal_integration_rate']")
      .type("{selectall}")
      .type(`30`, { force: true });

    // Add another commercial sheet if needed
    cy.get("button").contains("Ajouter une fiche commerciale").click();
    cy.wait(500);
    cy.get("input[type='checkbox']").eq(1).click({ force: true }); // Select a different checkbox this time
    cy.get("button[type=submit]").contains("Ajouter").click();
    cy.wait(500);

    // Save the product
    cy.get("button[data-test-id=save]").click({ force: true });
    cy.wait(1000);

    // Recharge pour vérifier la persistance
    cy.visit("http://localhost:3000/dashboard/produit");
    cy.go("back");
    cy.wait(2000);

    cy.url().should("include", "/dashboard/produit/editor/", {
      timeout: 10000,
    });

    // After update, the URL should contain the product ID in the format /dashboard/produit/editor/{id}
    cy.url().then((url) => {
      cy.log(`Current URL after update: ${url}`);

      // Extract the product ID from the URL
      const matches = url.match(/\/produit\/editor\/(\d+)/);

      if (matches && matches[1]) {
        const productId = parseInt(matches[1]);
        cy.log(`Extracted Produit ID: ${productId}`);

        // Verify the ID is a valid number
        expect(productId).to.be.a("number");
        expect(productId).to.be.greaterThan(0);

        // Now use the ID to verify the product data after update
        cy.authenticatedRequest({
          url: `http://localhost/api/products/view/${productId}`,
          method: "GET",
        }).then((response: any) => {
          cy.log(response);

          expect(response.status).to.eq(200);

          // Verify the product data
          cy.log("Retrieved produit data:", response.body);
          const content = response.body.content;

          expect(content).to.have.property("title", productTitle);
          expect(content).to.have.property("short_title", productTitle);

          expect(content).to.have.property(
            "price_type",
            "Coût forfaitaire par personne"
          );
          expect(content).to.have.property("selling_price", "20");

          expect(content).to.have.property(
            "admin_site",
            "AFPI Charleville-Mézières (Ardennes)"
          );

          expect(content.public_type).to.deep.equal("FI");

          expect(content.funders).to.deep.include({
            id: 3,
            name: "Autre",
          });

          content.fields.map(
            (field: {
              id: number;
              title: string;
              content: string | number;
              input_type: string;
              default_content: string;
              max_length: number | null;
              name: string;
            }) => {
              if (field.name == "product_margin") {
                expect(field.content).to.deep.equal("15");
              } else if (field.name == "product_tva") {
                expect(field.content).to.deep.equal("15");
              } else if (field.name == "product_success_rate") {
                expect(field.content).to.deep.equal("25");
              } else if (
                field.name == "product_professionnal_integration_rate"
              ) {
                expect(field.content).to.deep.equal("30");
              } else if (field.name == "product_contacts") {
                expect(field.content).to.deep.equal(
                  "fc@formation-industries-ca.fr"
                );
              } else {
                expect(field.content).to.deep.equal(
                  "<p>test ajout element updated</p>"
                );
              }
            }
          );

          // Check teaching modalities include both original and new ones
          // expect(content.teaching_modalities).to.deep.equal([
          //   {
          //     id: 2,
          //     name: "Distanciel",
          //   },
          //   {
          //     id: 3,
          //     name: "Mixte",
          //   },
          // ]);

          cy.log("Product data verified successfully");
        });
      } else {
        // If we can't extract the ID, fail the test with a helpful message
        cy.log("Failed to extract product ID from URL");
        throw new Error(`Could not extract product ID from URL: ${url}`);
      }
    });
  });
});

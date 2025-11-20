import { createRandomString } from "../../support/utils";

describe("Produit create", () => {
  it("Visit the produit page", () => {
    const randomInternalCode = createRandomString(8);
    const productTitle = "Test d'ajout de produit";

    cy.visit("http://localhost:3000/dashboard/produit");

    cy.get(".bottom-\\[2rem\\] > .text-uimm-gray-3 > path").click();
    cy.wait(3000);
    cy.get(
      ":nth-child(1) > .overflow-y > .h-\\[42px\\] > :nth-child(2) > .text-uimm-blue-2 > .max-h-32 > .truncate"
    ).click();

    cy.get(".grid > .p-3").click();

    cy.get("input[name='title']").type(productTitle);
    cy.get("input[name='short_title']").type(productTitle);

    cy.get("button").contains("Suivant").click();

    cy.get("select[name='price_type']").select(2);

    cy.get("input[name='selling_price']")
      .type("{selectall}")
      .type(`10`, { force: true });

    cy.get("input[name='product_margin']")
      .type("{selectall}")
      .type(`10`, { force: true });

    cy.get("select[name='admin_site']").select(2);
    cy.get("select[name='public_type']").select(2);

    cy.get("input[name='product_tva']")
      .type("{selectall}")
      .type(`10`, { force: true });

    cy.get("select[name='product_contacts']").select(1);

    cy.get("input[name='search_name_input']").eq(0).click({ force: true });
    cy.get("li.option").contains("CPF").click({ force: true });

    cy.get("button").contains("Suivant").click();

    for (let i = 0; i < 7; i++) {
      cy.get(".ck-content[contenteditable=true]")
        .eq(i)
        .then((el) => {
          // @ts-ignore
          const editor = el[0].ckeditorInstance;
          editor.setData("test ajout element");
        });
      cy.wait(500);
    }

    cy.get("input[name='search_name_input']").eq(1).click({ force: true });
    cy.get("li.option").contains("Mixte").click({ force: true });

    cy.get("input[name='product_success_rate']")
      .type("{selectall}", { force: true })
      .type(`15`, { force: true });

    cy.get("input[name='product_professionnal_integration_rate']")
      .type("{selectall}")
      .type(`20`, { force: true });

    cy.get("button").contains("Suivant").click();

    cy.get("button").contains("Ajouter une fiche commerciale").click();
    cy.wait(500);
    cy.get("input[type='checkbox']").eq(0).click({ force: true });
    cy.get("button[type=submit]").contains("Ajouter").click();
    cy.wait(500);

    cy.get("button").contains("Créer le produit").click();
    cy.wait(1000);
    // After creation, find and click on the formation
    cy.contains("span", productTitle)
      .parentsUntil(".bg-uimm-gray-3")
      .parent()
      .find(".max-h-32 > .justify-center")
      .click();
    cy.wait(9000);

    // Wait for redirect after creation - adjust timeout as needed
    cy.url().should("include", "/dashboard/produit/editor/", {
      timeout: 10000,
    });

    // After creation, the URL should contain the formation ID in the format /dashboard/formation/editor/{id}
    cy.url().then((url) => {
      cy.log(`Current URL after creation: ${url}`);

      // Updated regex to match the correct URL pattern with /editor/ in the path
      const matches = url.match(/\/produit\/editor\/(\d+)/);

      if (matches && matches[1]) {
        const productId = parseInt(matches[1]);
        cy.log(`Extracted Produit ID: ${productId}`);

        // Verify the ID is a valid number
        expect(productId).to.be.a("number");
        expect(productId).to.be.greaterThan(0);

        // Now use the ID to verify the formation data
        cy.authenticatedRequest({
          url: `http://172.19.148.62/api/products/view/${productId}`,
          method: "GET",
        }).then((response: any) => {
          cy.log(response);

          expect(response.status).to.eq(200);

          // Verify the formation data
          cy.log("Retrieved produit data:", response.body);
          const content = response.body.content;
          expect(content).to.have.property("title", productTitle);
          expect(content).to.have.property("short_title", productTitle);

          expect(content).to.have.property(
            "price_type",
            "Coût forfaitaire groupe"
          );
          expect(content).to.have.property("selling_price", "10");

          expect(content).to.have.property("admin_site", "CFAI Reims (Marne)");

          expect(content.public_type).to.deep.equal("FC");

          expect(content.funders).to.deep.equal([
            {
              id: 2,
              name: "CPF",
            },
          ]);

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
                expect(field.content).to.deep.equal("10");
              } else if (field.name == "product_tva") {
                expect(field.content).to.deep.equal("10");
              } else if (field.name == "product_success_rate") {
                expect(field.content).to.deep.equal("15");
              } else if (
                field.name == "product_professionnal_integration_rate"
              ) {
                expect(field.content).to.deep.equal("20");
              } else if (field.name == "product_contacts") {
                expect(field.content).to.deep.equal(
                  "alternance@formation-industries-ca.fr"
                );
              } else {
                expect(field.content).to.deep.equal(
                  "<p>test ajout element</p>"
                );
              }
            }
          );

          expect(content.teaching_modalities).to.deep.equal([
            {
              id: 3,
              name: "Mixte",
            },
          ]);

          // Add additional property checks as needed
          cy.log("Formation data verified successfully");
        });
      } else {
        // If we can't extract the ID, fail the test with a helpful message
        cy.log("Failed to extract formation ID from URL");
        throw new Error(`Could not extract formation ID from URL: ${url}`);
      }
    });
  });
});

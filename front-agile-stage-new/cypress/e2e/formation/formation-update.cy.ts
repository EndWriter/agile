import { createRandomString } from "../../support/utils";

describe("Formation update", () => {
  it("update the formation page", () => {
    const randomInternalCode = createRandomString(8);
    const formationTitle = "Test d'ajout de formation";

    cy.visit("http://localhost:3000/dashboard/formation");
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
    /* ==== End Cypress Studio ==== */
    cy.get(
      ":nth-child(1) > .overflow-y > .h-\\[42px\\] > :nth-child(2) > .h-\\[38px\\] > .max-h-32 > .justify-center"
    ).click();
    cy.wait(5000);

    cy.get("input[name='title']", { timeout: 10000 }).type("updated");
    cy.get("input[name='short_title']").type("updated");
    cy.get("input[name='internal_code']").type("updated");

    cy.get("input[name='accreditation_month_duration']")
      .type("{selectall}")
      .type(`6`, { force: true });
    cy.get("input[name='search_name_input']").eq(0).click({ force: true });
    cy.get("li.option").eq(1).click({ force: true });

    cy.get("select[name='domain']").select(1);
    cy.get("select[name='subdomain']").select(1);

    cy.get(".ck-content[contenteditable=true]")
      .first()
      .then((el) => {
        // @ts-ignore
        const editor = el[0].ckeditorInstance;
        editor.setData("test ajout niveau affiché au public updated");
      });

    cy.get("select[name='level']").select(3);

    cy.get("input[name='search_name_input']").eq(1).click({ force: true });
    cy.get("li.option").eq(1).click({ force: true });
    cy.get("body").click({ force: true });

    cy.get(".ck-content[contenteditable=true]")
      .eq(1)
      .then((el) => {
        // @ts-ignore
        const editor = el[0].ckeditorInstance;
        editor.setData("test ajout contrainte multisites updated");
      });
    cy.wait(1000);

    for (let i = 2; i < 22; i++) {
      cy.get(".ck-content[contenteditable=true]")
        .eq(i)
        .then((el) => {
          // @ts-ignore
          const editor = el[0].ckeditorInstance;
          editor.setData("test ajout element updated");
        });
      cy.wait(500);
    }

    cy.get("button[data-test-id=save]").click({ force: true }); // Fermer ou revalider

    cy.wait(1000);
    // Recharge pour vérifier la persistance
    cy.visit("http://localhost:3000/dashboard/formation");
    cy.go("back");
    cy.wait(2000);

    cy.url().should("include", "/dashboard/formation/editor/", {
      timeout: 10000,
    });

    // After creation, the URL should contain the formation ID in the format /dashboard/formation/editor/{id}
    cy.url().then((url) => {
      cy.log(`Current URL after creation: ${url}`);

      // Updated regex to match the correct URL pattern with /editor/ in the path
      const matches = url.match(/\/formation\/editor\/(\d+)/);

      if (matches && matches[1]) {
        const formationId = parseInt(matches[1]);
        cy.log(`Extracted Formation ID: ${formationId}`);

        // Verify the ID is a valid number
        expect(formationId).to.be.a("number");
        expect(formationId).to.be.greaterThan(0);

        // Now use the ID to verify the formation data
        cy.authenticatedRequest({
          url: `http://localhost/api/formations/view/${formationId}`,
          method: "GET",
        }).then((response: any) => {
          cy.log(response);

          expect(response.status).to.eq(200);

          // Verify the formation data
          cy.log("Retrieved formation data:", response.body);
          const content = response.body.content;
          expect(content.title).to.contain("updated");
          expect(content.short_title).to.contain("updated");
          expect(content.internal_code).to.contain("updated");
          expect(content.accreditation_month_duration).to.equal(6);

          // expect(content.public_type).to.deep.equal([
          //   {
          //     id: 1,
          //     name: "FI",
          //   },
          //   {
          //     id: 2,
          //     name: "FC",
          //   },
          // ]);

          expect(content).to.have.property("domain", "Technologie");
          expect(content).to.have.property(
            "subdomain",
            "Administratif, RH & Financier"
          );
          expect(content).to.have.property("level", 4);
          // expect(content.sites).to.deep.equal([
          //   {
          //     id: 1,
          //     name: "Pôle Formation UIMM, Charleville-Mézières (Ardennes)",
          //   },
          //   {
          //     id: 3,
          //     name: "Pôle Formation UIMM, Donchery (Ardennes)",
          //   },
          // ]);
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
              if (
                field.name !== "level_description" &&
                field.name !== "multisites_constraints"
              ) {
                expect(field.content).to.deep.equal(
                  "<p>test ajout element updated</p>"
                );
              } else if (field.name == "level_description") {
                expect(field.content).to.deep.equal(
                  "<p>test ajout niveau affiché au public updated</p>"
                );
              } else if (field.name == "multisites_constraints") {
                expect(field.content).to.deep.equal(
                  "<p>test ajout contrainte multisites updated</p>"
                );
              }
            }
          );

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

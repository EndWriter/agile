import { createRandomString } from "../../support/utils";

describe("Formation create", () => {
  it("Visit the formation page", () => {
    const randomInternalCode = createRandomString(8);
    const formationTitle = "Test d'ajout de formation";

    cy.visit("http://localhost:3000/dashboard/formation");

    cy.get(".bottom-\\[2rem\\] > .text-uimm-gray-3 > path").click();
    cy.get(
      ":nth-child(2) > .overflow-y > .h-\\[42px\\] > :nth-child(2) > .text-uimm-blue-2 > .max-h-32 > .justify-center"
    ).click();
    cy.get(".mt-3 > .p-3").click();

    cy.get("input[name='title']").type(formationTitle);
    cy.get("input[name='short_title']").type(formationTitle);
    cy.get("input[name='internal_code']").type(randomInternalCode);

    cy.get("input[name='accreditation_month_duration']")
      .type("{selectall}")
      .type(`4`, { force: true });
    cy.get("input[name='search_name_input']").eq(0).click({ force: true });
    cy.get("li.option").contains("FI").click({ force: true });

    cy.get("select[name='domain']").select(2);
    cy.get("select[name='subdomain']").select(2);

    cy.get(".ck-content[contenteditable=true]")
      .first()
      .then((el) => {
        // @ts-ignore
        const editor = el[0].ckeditorInstance;
        editor.setData("test ajout niveau affiché au public");
      });

    cy.get("select[name='level']").select(2);

    cy.get("input[name='search_name_input']").eq(1).click({ force: true });
    cy.get("li.option")
      .contains("Pôle Formation UIMM, Charleville-Mézières (Ardennes)")
      .click({ force: true });

    cy.get(".ck-content[contenteditable=true]")
      .eq(1)
      .then((el) => {
        // @ts-ignore
        const editor = el[0].ckeditorInstance;
        editor.setData("test ajout contrainte multisites");
      });
    cy.wait(1000);
    cy.get("button").contains("Suivant").click();

    for (let i = 2; i < 22; i++) {
      cy.get(".ck-content[contenteditable=true]")
        .eq(i)
        .then((el) => {
          // @ts-ignore
          const editor = el[0].ckeditorInstance;
          editor.setData("test ajout element");
        });
      cy.wait(500);
    }

    cy.get("button").contains("Suivant").click();
    cy.get("button").contains("Suivant").click();
    cy.get("button").contains("Créer la formation").click();
    cy.wait(1000);
    // After creation, find and click on the formation
    cy.contains("span", formationTitle)
      .parentsUntil(".bg-uimm-gray-3")
      .parent()
      .find(".max-h-32 > .justify-center")
      .click();
    cy.wait(2000);

    // Wait for redirect after creation - adjust timeout as needed
    cy.url().should("include", "/dashboard/formation/editor/", {
      timeout: 20000,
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
          url: `http://172.19.148.62/api/formations/view/${formationId}`,
          method: "GET",
        }).then((response: any) => {
          cy.log(response);

          expect(response.status).to.eq(200);

          // Verify the formation data
          cy.log("Retrieved formation data:", response.body);
          const content = response.body.content;
          expect(content).to.have.property("title", formationTitle);
          expect(content).to.have.property("short_title", formationTitle);
          expect(content).to.have.property("internal_code", randomInternalCode);
          expect(content).to.have.property("accreditation_month_duration", 4);
          expect(content.public_type).to.deep.equal([
            {
              id: 1,
              name: "FI",
            },
          ]);

          expect(content).to.have.property("domain", "Management");
          expect(content).to.have.property(
            "subdomain",
            "Technologies Industrielles"
          );
          expect(content).to.have.property("level", 3);
          expect(content.sites).to.deep.equal([
            {
              id: 1,
              name: "Pôle Formation UIMM, Charleville-Mézières (Ardennes)",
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
              if (
                field.name !== "level_description" &&
                field.name !== "multisites_constraints"
              ) {
                expect(field.content).to.deep.equal(
                  "<p>test ajout element</p>"
                );
              } else if (field.name == "level_description") {
                expect(field.content).to.deep.equal(
                  "<p>test ajout niveau affiché au public</p>"
                );
              } else if (field.name == "multisites_constraints") {
                expect(field.content).to.deep.equal(
                  "<p>test ajout contrainte multisites</p>"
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

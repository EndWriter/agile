import { createRandomString } from "../../support/utils";

describe("Programme create", () => {
  it("Visit the programme page", () => {
    const randomInternalCode = createRandomString(8);
    const programTitle = "Test d'ajout de programme";

    cy.visit("http://localhost:3000/dashboard/programme");

    cy.get(".bottom-\\[2rem\\] > .text-uimm-gray-3 > path").click();
    cy.wait(500);
    cy.get("input[type='checkbox']").eq(0).click({ force: true });
    cy.get(".mt-3 > .p-3").click();

    cy.get("input[name='title']").type(programTitle);
    cy.get("input[name='client']").type("La métallurgie jambon");
    cy.get("select[name='public_type']").select(1);
    cy.get("select[name='domain']").select(1);
    cy.get("button").contains("Créer le programme").click();

    cy.wait(1000);
    // After creation, find and click on the formation
    cy.contains("span", programTitle)
      .parentsUntil(".bg-uimm-gray-3")
      .parent()
      .find(".max-h-32 > .justify-center")
      .click();
    cy.wait(2000);

    // Wait for redirect after creation - adjust timeout as needed
    cy.url().should("include", "/dashboard/programme/editor/", {
      timeout: 10000,
    });

    // After creation, the URL should contain the formation ID in the format /dashboard/formation/editor/{id}
    cy.url().then((url) => {
      cy.log(`Current URL after creation: ${url}`);

      // Updated regex to match the correct URL pattern with /editor/ in the path
      const matches = url.match(/\/programme\/editor\/(\d+)/);

      if (matches && matches[1]) {
        const programId = parseInt(matches[1]);
        cy.log(`Extracted Produit ID: ${programId}`);

        // Verify the ID is a valid number
        expect(programId).to.be.a("number");
        expect(programId).to.be.greaterThan(0);

        // Now use the ID to verify the formation data
        cy.authenticatedRequest({
          url: `http://localhost/api/programs/view/${programId}`,
          method: "GET",
        }).then((response: any) => {
          cy.log(response);

          expect(response.status).to.eq(200);

          // Verify the formation data
          cy.log("Retrieved produit data:", response.body);
          const content = response.body.content;
          expect(content).to.have.property("title", programTitle);

          expect(content.public_type).to.deep.equal("FI");
          expect(content.domain).to.deep.equal("Technologie");
          expect(content.offer).to.deep.equal("La métallurgie jambon");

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

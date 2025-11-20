import { ProgrammeDataInterface } from "@/interfaces/dataInterface";
import { createRandomString } from "../../support/utils";

describe("Programme update", () => {
  //   Cypress.stop();

  it("update the programme page", () => {
    cy.visit("http://localhost:3000/dashboard/programme");

    // Get the ID before attempting to visit the editor page
    cy.authenticatedRequest({
      url: `http://localhost/api/programs/view/all/1`,
      method: "GET",
    }).then((response: any) => {
      const content = response.body.content;
      let id = 0;

      // Find the first matching item and break the loop
      for (let i = 0; i < content.length; i++) {
        const item = content[i];
        if (
          item.owner.first_name == "alexandre" &&
          item.owner.last_name == "derr"
        ) {
          id = item.id; // Use item.id if available
          break; // Exit the loop once we find a match
        }
      }

      cy.log("Found ID: " + id);

      // Make sure we're logged in before visiting the protected page
      cy.login();

      // Now visit the editor with the correct ID
      cy.visit("http://localhost:3000/dashboard/programme/editor/" + id);
    });

    // Wait outside the .then() to ensure the page has fully loaded
    cy.wait(1000);
    // Add assertions to verify we're on the correct page
    cy.url().should("include", "/programme/editor/");

    // Check if all 3 basic elements exist and if the data inside is coherent
    cy.contains("span", "Couverture").click();
    cy.contains("span", "Sommaire").click({ force: true });
    cy.contains("span", "Synthèse des durées").click({ force: true });
    cy.get("input[name='contact']").should("include.value", "derr alexandre");
    cy.get("input[name='mail']").should(
      "include.value",
      "alexandre.derr@agile.fr"
    );

    //Test to add a product
    cy.get("svg.w-3.h-3.text-gray-700").eq(4).click({ force: true });

    cy.get("button").contains("Ajouter un produit").click({ force: true });

    cy.get("input[type='checkbox']").eq(0).click({ force: true });
    // Store the product name for later use
    cy.get("span.text-sm.truncate.group")
      .eq(0)
      .invoke("text")
      .then(function (text) {
        // Fix duplicated text by finding where it repeats
        let actualProductName;
        const halfLength = Math.floor(text.length / 2);

        if (text.substring(0, halfLength) === text.substring(halfLength)) {
          // If first half equals second half, it's duplicated
          actualProductName = text.substring(0, halfLength).trim();
        } else {
          // Try to find repetition points
          for (
            let i = Math.floor(text.length / 3);
            i < Math.floor((text.length * 2) / 3);
            i++
          ) {
            if (text.substring(0, i) === text.substring(i, i * 2)) {
              actualProductName = text.substring(0, i).trim();
              break;
            }
          }

          // If no repetition found, just use the original text
          if (!actualProductName) {
            actualProductName = text.trim();
          }
        }
        cy.get("button").contains("Ajouter").click({ force: true });

        cy.get("span").contains(actualProductName).click();
      });

    // Test to add a commercial-chapter

    cy.get("svg.w-3.h-3.text-gray-700").eq(4).click({ force: true });

    cy.get("button")
      .contains("Ajouter une fiche-commerciale")
      .click({ force: true });

    cy.wait(1000);

    cy.get("input[type='checkbox']").eq(0).click({ force: true });
    // Store the commercial name for later use
    cy.get("span.text-sm.truncate.group")
      .eq(0)
      .invoke("text")
      .then(function (text) {
        // Fix duplicated text by finding where it repeats
        let actualCommercialName;
        const halfLength = Math.floor(text.length / 2);

        if (text.substring(0, halfLength) === text.substring(halfLength)) {
          // If first half equals second half, it's duplicated
          actualCommercialName = text.substring(0, halfLength).trim();
        } else {
          // Try to find repetition points
          for (
            let i = Math.floor(text.length / 3);
            i < Math.floor((text.length * 2) / 3);
            i++
          ) {
            if (text.substring(0, i) === text.substring(i, i * 2)) {
              actualCommercialName = text.substring(0, i).trim();
              break;
            }
          }

          // If no repetition found, just use the original text
          if (!actualCommercialName) {
            actualCommercialName = text.trim();
          }
        }
        cy.get("button[type='submit'").click({ force: true });

        cy.get("span").contains(actualCommercialName).click();
      });

    // Test to add a page libre
    cy.get("svg.w-3.h-3.text-gray-700").eq(4).click({ force: true });

    cy.get("button").contains("Ajouter une page libre").click({ force: true });

    cy.wait(1000);

    cy.get(".grayscale-\\[40\\%\\]").eq(0).click({ force: true });

    cy.get("button").contains("Ajouter une page").click({ force: true });
    cy.get(
      '[d="M9 3.48135C11.8425 3.48135 14.3775 5.07885 15.615 7.60635C15.1725 8.52135 14.55 9.30885 13.8075 9.94635L14.865 11.0038C15.9075 10.0813 16.7325 8.92635 17.25 7.60635C15.9525 4.31385 12.75 1.98135 9 1.98135C8.0475 1.98135 7.1325 2.13135 6.27 2.40885L7.5075 3.64635C7.995 3.54885 8.49 3.48135 9 3.48135ZM8.1975 4.33635L9.75 5.88885C10.1775 6.07635 10.5225 6.42135 10.71 6.84885L12.2625 8.40135C12.3225 8.14635 12.3675 7.87635 12.3675 7.59885C12.375 5.73885 10.86 4.23135 9 4.23135C8.7225 4.23135 8.46 4.26885 8.1975 4.33635ZM1.5075 1.88385L3.5175 3.89385C2.295 4.85385 1.3275 6.12885 0.75 7.60635C2.0475 10.8988 5.25 13.2313 9 13.2313C10.14 13.2313 11.235 13.0138 12.24 12.6163L14.805 15.1813L15.8625 14.1238L2.565 0.818848L1.5075 1.88385ZM7.1325 7.50885L9.09 9.46635C9.06 9.47385 9.03 9.48135 9 9.48135C7.965 9.48135 7.125 8.64135 7.125 7.60635C7.125 7.56885 7.1325 7.54635 7.1325 7.50885ZM4.5825 4.95885L5.895 6.27135C5.7225 6.68385 5.625 7.13385 5.625 7.60635C5.625 9.46635 7.14 10.9813 9 10.9813C9.4725 10.9813 9.9225 10.8838 10.3275 10.7113L11.0625 11.4463C10.4025 11.6263 9.7125 11.7313 9 11.7313C6.1575 11.7313 3.6225 10.1338 2.385 7.60635C2.91 6.53385 3.675 5.64885 4.5825 4.95885Z"]'
    )
      .eq(0)
      .click({ force: true });

    cy.get(
      '[d="M9 3.48135C11.8425 3.48135 14.3775 5.07885 15.615 7.60635C15.1725 8.52135 14.55 9.30885 13.8075 9.94635L14.865 11.0038C15.9075 10.0813 16.7325 8.92635 17.25 7.60635C15.9525 4.31385 12.75 1.98135 9 1.98135C8.0475 1.98135 7.1325 2.13135 6.27 2.40885L7.5075 3.64635C7.995 3.54885 8.49 3.48135 9 3.48135ZM8.1975 4.33635L9.75 5.88885C10.1775 6.07635 10.5225 6.42135 10.71 6.84885L12.2625 8.40135C12.3225 8.14635 12.3675 7.87635 12.3675 7.59885C12.375 5.73885 10.86 4.23135 9 4.23135C8.7225 4.23135 8.46 4.26885 8.1975 4.33635ZM1.5075 1.88385L3.5175 3.89385C2.295 4.85385 1.3275 6.12885 0.75 7.60635C2.0475 10.8988 5.25 13.2313 9 13.2313C10.14 13.2313 11.235 13.0138 12.24 12.6163L14.805 15.1813L15.8625 14.1238L2.565 0.818848L1.5075 1.88385ZM7.1325 7.50885L9.09 9.46635C9.06 9.47385 9.03 9.48135 9 9.48135C7.965 9.48135 7.125 8.64135 7.125 7.60635C7.125 7.56885 7.1325 7.54635 7.1325 7.50885ZM4.5825 4.95885L5.895 6.27135C5.7225 6.68385 5.625 7.13385 5.625 7.60635C5.625 9.46635 7.14 10.9813 9 10.9813C9.4725 10.9813 9.9225 10.8838 10.3275 10.7113L11.0625 11.4463C10.4025 11.6263 9.7125 11.7313 9 11.7313C6.1575 11.7313 3.6225 10.1338 2.385 7.60635C2.91 6.53385 3.675 5.64885 4.5825 4.95885Z"]'
    )
      .eq(4)
      .click({ force: true });

    cy.get(
      '[d="M9 3.48135C11.8425 3.48135 14.3775 5.07885 15.615 7.60635C15.1725 8.52135 14.55 9.30885 13.8075 9.94635L14.865 11.0038C15.9075 10.0813 16.7325 8.92635 17.25 7.60635C15.9525 4.31385 12.75 1.98135 9 1.98135C8.0475 1.98135 7.1325 2.13135 6.27 2.40885L7.5075 3.64635C7.995 3.54885 8.49 3.48135 9 3.48135ZM8.1975 4.33635L9.75 5.88885C10.1775 6.07635 10.5225 6.42135 10.71 6.84885L12.2625 8.40135C12.3225 8.14635 12.3675 7.87635 12.3675 7.59885C12.375 5.73885 10.86 4.23135 9 4.23135C8.7225 4.23135 8.46 4.26885 8.1975 4.33635ZM1.5075 1.88385L3.5175 3.89385C2.295 4.85385 1.3275 6.12885 0.75 7.60635C2.0475 10.8988 5.25 13.2313 9 13.2313C10.14 13.2313 11.235 13.0138 12.24 12.6163L14.805 15.1813L15.8625 14.1238L2.565 0.818848L1.5075 1.88385ZM7.1325 7.50885L9.09 9.46635C9.06 9.47385 9.03 9.48135 9 9.48135C7.965 9.48135 7.125 8.64135 7.125 7.60635C7.125 7.56885 7.1325 7.54635 7.1325 7.50885ZM4.5825 4.95885L5.895 6.27135C5.7225 6.68385 5.625 7.13385 5.625 7.60635C5.625 9.46635 7.14 10.9813 9 10.9813C9.4725 10.9813 9.9225 10.8838 10.3275 10.7113L11.0625 11.4463C10.4025 11.6263 9.7125 11.7313 9 11.7313C6.1575 11.7313 3.6225 10.1338 2.385 7.60635C2.91 6.53385 3.675 5.64885 4.5825 4.95885Z"]'
    )
      .eq(5)
      .click({ force: true });

    // Save the programme
    cy.get("button[data-test-id=save]").click({ force: true });
    cy.wait(1000);
  });
});

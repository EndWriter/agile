describe("Bloc update", () => {
  it("Visit the bloc page", () => {
    cy.visit("http://localhost:3000/dashboard/bloc");

    // Clique sur le premier bloc de la liste
    cy.get(
      ":nth-child(1) > .overflow-y > .h-\\[42px\\] > :nth-child(2) > .h-\\[38px\\] > .max-h-32 > .justify-center"
    ).click();
    cy.wait(2000);

    // Mise à jour des champs
    cy.get("input[name='title']").type(" mis à jour");
    cy.get("select[name='certifier']").select(1); // ou autre valeur disponible
    cy.get("input[name='rs_code']").clear().type("updatedRS");
    cy.get("input[name='internal_code']").clear().type("updatedInternal");
    cy.get("input[name='external_url']")
      .clear()
      .type("https://www.francecompetences.fr/bloc-updated");
    cy.get("input[name='external_creation_date']").clear().type("2025-02-02");
    cy.get("input[name='external_end_date']").clear().type("2025-12-31");

    // Gestion des compétences liées (si applicable)
    cy.get(".w-\\[20px\\]").click({ force: true }); // Ouverture menu des compétences
    cy.get(".null > button > .w-6").click({ force: true }); // Éventuellement suppression ou autre action
    cy.get(":nth-child(1) > button > .w-6").click(); // Peut-être revalidation ou fermeture

    cy.wait(200);

    // Recharge de la page pour vérifier que les données sont persistées
    cy.visit("http://localhost:3000/dashboard/bloc");
    cy.go("back");
    cy.wait(2000);

    // Vérification des champs mis à jour
    cy.get("input[name='title']").should("include.value", "mis à jour");
    cy.get("input[name='rs_code']").should("include.value", "updatedRS");
    cy.get("input[name='internal_code']").should(
      "include.value",
      "updatedInternal"
    );
    cy.get("input[name='external_url']").should(
      "include.value",
      "https://www.francecompetences.fr/bloc-updated"
    );
  });
});

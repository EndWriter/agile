/// <reference types="cypress" />
// ***********************************************
// This example commands.ts shows you how to
// create various custom commands and overwrite
// existing commands.
//
// For more comprehensive examples of custom
// commands please read more here:
// https://on.cypress.io/custom-commands
// ***********************************************
//
//
// -- This is a parent command --
Cypress.Commands.add("login" as any, () => {
  cy.session("user-login", () => {
    cy.visit("http://localhost:3000");
    cy.get("input").first().type("alexandre.derr@agile.fr");
    cy.get("input").last().type("aRb5*4zHt2pD");
    cy.get("button").last().click();
    cy.wait(2000);
    cy.url({ timeout: 20000 }).should("include", "/dashboard");
  });
});

Cypress.Commands.add("checkNoToastErrors" as any, () => {
  cy.get("body").then(($body) => {
    if ($body.find(".Toastify__toast--error").length > 0) {
      throw new Error("Unexpected Toastify error detected");
    }
  });
});

Cypress.Commands.add("loginAndGetToken" as any, () => {
  return cy.session(
    "user-token",
    () => {
      cy.request({
        method: "POST",
        url: `${Cypress.env("API_DOMAIN")}api/auth/loginWithPassword`,
        body: {
          email: Cypress.env("auth_email"),
          password: Cypress.env("auth_password"),
        },
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
          "Access-Control-Allow-Origin": "*",
        },
      }).then((response) => {
        const data = response.body;
        // Store the token from the response
        window.localStorage.setItem("authToken", data.access_token); // Adjust based on your API response structure
        Cypress.env("authToken", data.access_token);

        return data.access_token;
      });
    },
    {
      validate: () => {
        // Optional validation to check if session is still valid
        cy.window().then((win) => {
          const token = win.localStorage.getItem("authToken");
          // Sync localStorage token with Cypress.env
          if (token) {
            Cypress.env("authToken", token);
          }
          return !!token;
        });
      },
      // Ensure caching doesn't cause issues
      cacheAcrossSpecs: false,
    }
  );
});
Cypress.Commands.add("authenticatedRequest" as any, (options: any) => {
  // First, ensure we have a token
  const currentToken = Cypress.env("authToken");

  if (!currentToken) {
    // Token doesn't exist, get one first
    return cy.loginAndGetToken().then(() => {
      // Add a short delay to ensure token is fully processed
      cy.wait(500);

      // Get the token again after login
      const token = Cypress.env("authToken");

      if (!token) {
        cy.log("DEBUG: No token after loginAndGetToken");
        cy.log("Env vars:", Cypress.env());
        throw new Error("Failed to obtain authentication token");
      }

      const defaultOptions = {
        headers: {
          Authorization: `Bearer ${token}`,
          Accept: "application/json",
          "Content-Type": "application/json",
        },
      };

      // Merge options correctly
      const mergedOptions = {
        ...options,
        headers: {
          ...defaultOptions.headers,
          ...(options.headers || {}),
        },
      };

      return cy.request(mergedOptions);
    });
  } else {
    // Token already exists, use it directly
    const defaultOptions = {
      headers: {
        Authorization: `Bearer ${currentToken}`,
        Accept: "application/json",
        "Content-Type": "application/json",
      },
    };

    // Merge options correctly
    const mergedOptions = {
      ...options,
      headers: {
        ...defaultOptions.headers,
        ...(options.headers || {}),
      },
    };

    return cy.request(mergedOptions);
  }
});

export {};
//
//
// -- This is a child command --
// Cypress.Commands.add('drag', { prevSubject: 'element'}, (subject, options) => { ... })
//
//
// -- This is a dual command --
// Cypress.Commands.add('dismiss', { prevSubject: 'optional'}, (subject, options) => { ... })
//
//
// -- This will overwrite an existing command --
// Cypress.Commands.overwrite('visit', (originalFn, url, options) => { ... })
//
declare global {
  namespace Cypress {
    interface Chainable {
      login(): Chainable<void>;
      checkNoToastErrors(): void;
      loginAndGetToken(): Chainable<string>;
      authenticatedRequest(options: any): any;
    }
  }
}

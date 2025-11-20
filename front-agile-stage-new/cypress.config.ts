import { defineConfig } from "cypress";

export default defineConfig({
  projectId: '8uz2sv',
  e2e: {
    setupNodeEvents(on, config) {
      // implement node event listeners here
    },
    baseUrl: "http://localhost:3000",
    experimentalStudio: true,
  },
  env: {
    API_DOMAIN: "http://172.19.148.62/",
    auth_email: "alexandre.derr@agile.fr",
    auth_password: "aRb5*4zHt2pD",
  },
});

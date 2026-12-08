const { defineConfig } = require("cypress");

module.exports = defineConfig({
  defaultCommandTimeout: 6000,
  watchForFileChanges :false,
  e2e: {
    baseUrl: "https://rahulshettyacademy.com",
    setupNodeEvents(on, config) {
      // implement node event listeners here
    },
  },
});

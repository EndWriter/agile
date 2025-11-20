// run-tests.js
const cypress = require("cypress");
const fs = require("fs");
const path = require("path");

// Path to your e2e directory
const E2E_DIR = path.join(__dirname, "cypress", "e2e");

// You can specify subfolders to run tests from
// Leave empty to run from all subfolders
const SUBFOLDERS_TO_RUN = [
  // For example: 'auth', 'dashboard', 'user-profile'
  // Empty array means run from all subfolders
  "module",
  "competence",
  "bloc",
  "certification",
  "formation",
  "fiche-commerciale",
  "produit",
  "programme",
];

// Find all test files in the specified subfolders or all subfolders
function getAllTestFiles() {
  let testFiles = [];

  // Get all subfolders if none specified
  const subfolders =
    SUBFOLDERS_TO_RUN.length > 0
      ? SUBFOLDERS_TO_RUN
      : fs.readdirSync(E2E_DIR).filter((item) => {
          const itemPath = path.join(E2E_DIR, item);
          return fs.statSync(itemPath).isDirectory();
        });
  console.log(subfolders, E2E_DIR);
  // Get all test files from each subfolder
  subfolders.forEach((subfolder) => {
    const subfolderPath = path.join(E2E_DIR, subfolder);

    if (
      fs.existsSync(subfolderPath) &&
      fs.statSync(subfolderPath).isDirectory()
    ) {
      const files = fs
        .readdirSync(subfolderPath)
        .filter((file) => file.endsWith(".cy.ts"))
        .map((file) => path.join("cypress/e2e", subfolder, file));

      testFiles = testFiles.concat(files);
    }
  });

  return testFiles;
}

// Run tests sequentially
async function runTests() {
  const testFiles = getAllTestFiles();

  console.log(
    `Found ${testFiles.length} tests to run across ${
      SUBFOLDERS_TO_RUN.length > 0 ? SUBFOLDERS_TO_RUN.length : "all"
    } subfolder(s)`
  );

  for (const spec of testFiles) {
    console.log(`\n=== Running test: ${spec} ===`);

    const results = await cypress.run({
      spec: spec,
      config: {
        video: false, // Optional: disable video to speed up execution
      },
    });

    const status = results.totalFailed === 0 ? "PASSED" : "FAILED";
    console.log(
      `Test ${spec} ${status} (${results.totalPassed} passed, ${results.totalFailed} failed)`
    );

    // Optional: if you want to stop on first failure, uncomment these lines
    if (results.totalFailed > 0) {
      console.error("Test failed, stopping execution");
      process.exit(1);
    }
  }
}

runTests()
  .then(() => console.log("\n✅ All tests completed"))
  .catch((err) => {
    console.error("\n❌ Error running tests:", err);
    process.exit(1);
  });

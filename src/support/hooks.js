const { Before, After, BeforeAll, AfterAll, Status } = require('@cucumber/cucumber');
const fs = require('fs');
const path = require('path');

// Create reports directory if it doesn't exist
const reportsDir = path.join(process.cwd(), 'reports');
if (!fs.existsSync(reportsDir)) {
  fs.mkdirSync(reportsDir, { recursive: true });
}

BeforeAll(async function () {
  console.log('Starting test execution...');
});

Before(async function () {
  console.log(`Starting scenario: ${this.scenario?.name || 'Unknown'}`);
  await this.init();
});

After(async function (result) {
  const scenario = this.scenario;
  const status = result.result?.status;
  
  console.log(`Scenario completed: ${scenario?.name || 'Unknown'} - Status: ${status}`);
  
  // Take screenshot on failure
  if (status === Status.FAILED) {
    const screenshot = await this.page.screenshot({ 
      fullPage: true,
      path: `reports/screenshots/${scenario?.name?.replace(/[^a-zA-Z0-9]/g, '_')}_${Date.now()}.png`
    });
    await this.attach(screenshot, 'image/png');
  }
  
  // Clean up browser resources
  await this.destroy();
});

AfterAll(async function () {
  console.log('Test execution completed!');
  console.log('Check reports folder for detailed results');
});

// Global error handler
if (typeof process !== 'undefined') {
  process.on('unhandledRejection', (reason, promise) => {
    console.error('Unhandled Rejection at:', promise, 'reason:', reason);
  });

  process.on('uncaughtException', (error) => {
    console.error('Uncaught Exception:', error);
  });
}

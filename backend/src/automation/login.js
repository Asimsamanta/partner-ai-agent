const logger = require('../utils/logger');
const { captureScreenshot } = require('./screenshots');
const { sleep } = require('../utils/helper');

async function executeLoginStep(page, partnerData, executionId) {
  logger.info(`[Step 1/6: Login] Logging into FreshCart Admin Portal (https://migration.demn8gjs27bhv.amplifyapp.com/login)...`);
  
  try {
    await page.goto('https://migration.demn8gjs27bhv.amplifyapp.com/login', { waitUntil: 'networkidle', timeout: 30000 });
    await sleep(1000);

    // Fill credentials
    await page.fill('input[placeholder="you@company.com"]', 'freshcart@gmail.com');
    await page.fill('input[placeholder="Enter your password"]', 'Welcome@123');

    // Click Tenant role preset
    const tenantBtn = page.locator('button:has-text("Tenant")');
    if (await tenantBtn.isVisible()) {
      await tenantBtn.click();
      await sleep(500);
    }

    // Click Log in
    await page.click('button:has-text("Log in")');
    await sleep(4000);

    // Navigate to /partner page
    await page.goto('https://migration.demn8gjs27bhv.amplifyapp.com/partner', { waitUntil: 'networkidle', timeout: 30000 });
    await sleep(2000);

    const screenshotUrl = await captureScreenshot(page, '1_login', executionId);

    return {
      step: 'login',
      success: true,
      message: 'Logged in successfully to FreshCart Admin Portal and loaded Partner Dashboard.',
      screenshotUrl,
    };
  } catch (error) {
    logger.error('[Step 1/6: Login] Step failed:', error);
    throw error;
  }
}

module.exports = {
  executeLoginStep,
};

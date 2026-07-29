const logger = require('../utils/logger');
const { captureScreenshot } = require('./screenshots');
const { sleep } = require('../utils/helper');

async function executeAuthenticationStep(page, partnerData, executionId) {
  logger.info(`[Step 4/6: Step 3 Authentication Modal] Setting user credentials & password Partner@123...`);
  
  try {
    const passInput = page.locator('input[placeholder="Password"]');
    if (await passInput.isVisible()) {
      await passInput.focus();
      await page.keyboard.type(partnerData.password || 'Partner@123');
      await page.keyboard.press('Tab');
      await sleep(500);
    }

    await page.locator('button:has-text("Next")').last().click();
    await sleep(2000);

    const screenshotUrl = await captureScreenshot(page, '4_authentication', executionId);

    return {
      step: 'authentication',
      success: true,
      message: 'Step 3 User credentials & Password configured.',
      screenshotUrl,
    };
  } catch (error) {
    logger.error('[Step 4/6: Authentication Step] Step failed:', error);
    throw error;
  }
}

module.exports = {
  executeAuthenticationStep,
};

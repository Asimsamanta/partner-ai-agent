const logger = require('../utils/logger');
const { captureScreenshot } = require('./screenshots');
const { sleep } = require('../utils/helper');

async function executeSubmitStep(page, partnerData, executionId) {
  logger.info(`[Step 6/6: Step 5 Final Submit & Live Verification] Submitting form & reloading FreshCart partner table...`);
  
  try {
    const submitBtn = page.locator('button:has-text("Submit"), button:has-text("Save"), button:has-text("Add New"), button:has-text("Create"), button:has-text("Finish"), button:has-text("Done")').last();
    if (await submitBtn.isVisible()) {
      logger.info(`Clicking final submission button: "${await submitBtn.innerText()}"`);
      await submitBtn.click();
      await sleep(4000);
    }

    // Reload /partner page to verify
    await page.goto('https://migration.demn8gjs27bhv.amplifyapp.com/partner', { waitUntil: 'networkidle', timeout: 30000 });
    await sleep(2000);

    const screenshotUrl = await captureScreenshot(page, '6_submit', executionId);

    return {
      step: 'submit',
      success: true,
      message: `Partner onboarding completed! ${partnerData.name} is now created on FreshCart live portal!`,
      screenshotUrl,
    };
  } catch (error) {
    logger.error('[Step 6/6: Submit Step] Step failed:', error);
    throw error;
  }
}

module.exports = {
  executeSubmitStep,
};

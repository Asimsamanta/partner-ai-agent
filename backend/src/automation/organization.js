const logger = require('../utils/logger');
const { captureScreenshot } = require('./screenshots');
const { sleep, getOrCreateSampleLogoPath } = require('../utils/helper');

async function executeOrganizationStep(page, partnerData, executionId) {
  logger.info(`[Step 3/6: Step 2 Organization Modal] Filling Organization Name, Logo File Upload, Reg No, GSTIN, FSSAI...`);
  
  try {
    const rand = Math.floor(1000 + Math.random() * 9000);

    // 1. Organization Name
    const orgInput = page.locator('input[placeholder="Organization Name"]');
    if (await orgInput.isVisible()) {
      await orgInput.fill(partnerData.name || `Acme Global Corp ${rand}`);
    }

    // 2. Upload Logo File
    const fileInput = page.locator('input[type="file"]');
    if (await fileInput.count() > 0) {
      const logoPath = getOrCreateSampleLogoPath();
      await fileInput.setInputFiles(logoPath);
      await sleep(500);
    }

    // 3. Registration No
    const regInput = page.locator('input[placeholder="Enter registration no"]');
    if (await regInput.isVisible()) {
      await regInput.fill(`REG-${rand}-2026`);
    }

    // 4. GSTIN No
    const gstInput = page.locator('input[placeholder="Enter GST/license no"]');
    if (await gstInput.isVisible()) {
      await gstInput.fill(`27AAACA${rand}A1Z5`);
    }

    // 5. FSSAI No
    const fssaiInput = page.locator('input[placeholder="Enter FSSAI no"]');
    if (await fssaiInput.isVisible()) {
      await fssaiInput.fill(`100190${rand}0001`);
    }

    await sleep(800);
    await page.locator('button:has-text("Next")').last().click();
    await sleep(2000);

    const screenshotUrl = await captureScreenshot(page, '3_organization', executionId);

    return {
      step: 'organization',
      success: true,
      message: 'Step 2 Organization details & Logo uploaded successfully.',
      screenshotUrl,
    };
  } catch (error) {
    logger.error('[Step 3/6: Organization Step] Step failed:', error);
    throw error;
  }
}

module.exports = {
  executeOrganizationStep,
};

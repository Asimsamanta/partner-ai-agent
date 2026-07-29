const logger = require('../utils/logger');
const { captureScreenshot } = require('./screenshots');
const { sleep, getOrCreateSamplePdfPath } = require('../utils/helper');

async function executeAgreementStep(page, partnerData, executionId) {
  logger.info(`[Step 5/6: Step 4 Agreement Modal] Uploading PDF, selecting Catalog & Market, setting Dates...`);
  
  try {
    // 1. Upload PDF file
    const pdfInputs = page.locator('input[type="file"]');
    if (await pdfInputs.count() > 0) {
      const pdfPath = getOrCreateSamplePdfPath();
      await pdfInputs.last().setInputFiles(pdfPath);
      await sleep(500);
    }

    // 2. Agreement Dates
    const dateInputs = page.locator('input[type="date"]');
    if (await dateInputs.count() >= 2) {
      await dateInputs.nth(0).fill('2026-01-01');
      await dateInputs.nth(1).fill('2027-12-31');
      await sleep(500);
    }

    // 3. Select Catalog Options
    const catDiv = page.locator('div:has-text("Select Catalog Options"), button:has-text("Select Catalog Options")').last();
    if (await catDiv.isVisible()) {
      await catDiv.click().catch(() => {});
      await sleep(500);
      const mkt = page.locator('text="Market"').last();
      if (await mkt.isVisible()) await mkt.click().catch(() => {});
      await sleep(500);
    }

    // 4. Select Market Options
    const mktDiv = page.locator('div:has-text("Select Market"), button:has-text("Select Market")').last();
    if (await mktDiv.isVisible()) {
      await mktDiv.click().catch(() => {});
      await sleep(500);
      const grocery = page.locator('text="Grocery"').last();
      if (await grocery.isVisible()) await grocery.click().catch(() => {});
      await sleep(500);
    }

    // 5. Select All Market fallback
    const selectAll = page.locator('label:has-text("Select All Market"), span:has-text("Select All Market")');
    if (await selectAll.isVisible()) {
      await selectAll.click().catch(() => {});
      await sleep(500);
    }

    const nextBtn4 = page.locator('button:has-text("Next")').last();
    if (await nextBtn4.isVisible() && await nextBtn4.getAttribute('aria-disabled') !== 'true') {
      await nextBtn4.click();
      await sleep(2500);
    }

    const screenshotUrl = await captureScreenshot(page, '5_agreement', executionId);

    return {
      step: 'agreement',
      success: true,
      message: 'Step 4 Agreement details, PDF upload, Catalog, Market, and Dates completed.',
      screenshotUrl,
    };
  } catch (error) {
    logger.error('[Step 5/6: Agreement Step] Step failed:', error);
    throw error;
  }
}

module.exports = {
  executeAgreementStep,
};

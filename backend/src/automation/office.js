const logger = require('../utils/logger');
const { captureScreenshot } = require('./screenshots');
const { sleep } = require('../utils/helper');

async function executeOfficeStep(page, partnerData, executionId) {
  logger.info(`[Step 2/6: Step 1 Office Modal] Opening form and filling Office Name, Email, Phone, Address, City, State, Country, Zipcode...`);
  
  try {
    const createBtn = page.locator('button:has-text("Create Partner")');
    if (await createBtn.isVisible()) {
      await createBtn.click();
      await sleep(1500);
    }

    // 1. Office Name
    const nameInput = page.locator('input[placeholder="Office Name"]');
    if (await nameInput.isVisible()) {
      await nameInput.fill(partnerData.name || 'Acme Global Seller');
    }

    // 2. Email
    const emailInput = page.locator('input[placeholder="Email"]');
    if (await emailInput.isVisible()) {
      await emailInput.fill(partnerData.email || 'partner@freshcart.com');
    }

    // 3. Phone
    const phoneInput = page.locator('input[type="tel"]');
    if (await phoneInput.isVisible()) {
      await phoneInput.fill(partnerData.phone || '9876543210');
    }

    // 4. Address
    const addrInput = page.locator('input[placeholder="Search address"]');
    if (await addrInput.isVisible()) {
      await addrInput.fill(partnerData.officeAddress || '100 Innovation Way');
    }

    // 5. City
    const cityInput = page.locator('input[placeholder="City"]');
    if (await cityInput.isVisible()) {
      await cityInput.fill('San Francisco');
    }

    // 6. State
    const stateInput = page.locator('input[placeholder="State"]');
    if (await stateInput.isVisible()) {
      await stateInput.fill('California');
    }

    // 7. Country
    const countryInput = page.locator('input[placeholder="Country"]');
    if (await countryInput.isVisible()) {
      await countryInput.fill('United States');
    }

    // 8. Zipcode
    const zipInput = page.locator('input[placeholder="Zipcode"]');
    if (await zipInput.isVisible()) {
      await zipInput.fill(partnerData.zipcode || '94105');
    }

    await sleep(500);
    await page.click('button:has-text("Next")');
    await sleep(2000);

    const screenshotUrl = await captureScreenshot(page, '2_office', executionId);

    return {
      step: 'office',
      success: true,
      message: 'Step 1 Office details configured and advanced to Step 2.',
      screenshotUrl,
    };
  } catch (error) {
    logger.error('[Step 2/6: Office Step] Step failed:', error);
    throw error;
  }
}

module.exports = {
  executeOfficeStep,
};

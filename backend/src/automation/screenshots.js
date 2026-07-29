const path = require('path');
const { PATHS } = require('../config/constants');
const { ensureDirectoryExists } = require('../utils/helper');
const logger = require('../utils/logger');

async function captureScreenshot(page, stepName, executionId) {
  try {
    ensureDirectoryExists(PATHS.SCREENSHOTS);
    const filename = `${executionId}_step_${stepName}_${Date.now()}.png`;
    const filepath = path.join(PATHS.SCREENSHOTS, filename);

    if (page && typeof page.screenshot === 'function') {
      await page.screenshot({ path: filepath, fullPage: true });
      logger.info(`Captured screenshot for step [${stepName}]: ${filename}`);
      return `/screenshots/${filename}`;
    }
  } catch (error) {
    logger.error(`Failed to capture screenshot for step [${stepName}]:`, error);
  }
  return null;
}

module.exports = {
  captureScreenshot,
};

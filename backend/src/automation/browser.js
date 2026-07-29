const { chromium } = require('playwright');
const logger = require('../utils/logger');
const { PLAYWRIGHT_HEADLESS, SLO_TIMEOUT_MS } = require('../config/constants');

class BrowserManager {
  constructor() {
    this.browser = null;
    this.context = null;
    this.page = null;
  }

  async initialize() {
    try {
      logger.info(`Initializing Playwright Chromium Browser (Headless: ${PLAYWRIGHT_HEADLESS})...`);
      this.browser = await chromium.launch({
        headless: PLAYWRIGHT_HEADLESS,
        args: ['--no-sandbox', '--disable-setuid-sandbox'],
      });
      this.context = await this.browser.newContext({
        viewport: { width: 1280, height: 800 },
        userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
      });
      this.page = await this.context.newPage();
      this.page.setDefaultTimeout(SLO_TIMEOUT_MS);
      logger.info('Playwright Browser context and page successfully created.');
      return { browser: this.browser, context: this.context, page: this.page };
    } catch (error) {
      logger.error('Failed to initialize Playwright browser:', error);
      throw error;
    }
  }

  async close() {
    try {
      if (this.page) await this.page.close().catch(() => {});
      if (this.context) await this.context.close().catch(() => {});
      if (this.browser) await this.browser.close().catch(() => {});
      logger.info('Playwright Browser resources closed clean.');
    } catch (error) {
      logger.error('Error closing Playwright browser resources:', error);
    }
  }
}

module.exports = BrowserManager;

const path = require('path');

const ROOT_DIR = path.resolve(__dirname, '../../');

module.exports = {
  PORT: process.env.PORT || 5000,
  NODE_ENV: process.env.NODE_ENV || 'development',
  CLIENT_URL: process.env.CLIENT_URL || 'http://localhost:3000',
  OPENAI_API_KEY: process.env.OPENAI_API_KEY || '',
  OPENAI_MODEL: process.env.OPENAI_MODEL || 'gpt-4o',
  TARGET_PORTAL_URL: process.env.TARGET_PORTAL_URL || 'https://partner-portal.example.com',
  PLAYWRIGHT_HEADLESS: process.env.PLAYWRIGHT_HEADLESS === 'true',
  SLO_TIMEOUT_MS: parseInt(process.env.SLO_TIMEOUT_MS || '30000', 10),
  
  PATHS: {
    ROOT: ROOT_DIR,
    UPLOADS: path.join(ROOT_DIR, 'uploads'),
    SCREENSHOTS: path.join(ROOT_DIR, 'screenshots'),
    LOGS: path.join(ROOT_DIR, 'logs'),
  },

  STEPS: {
    LOGIN: 'login',
    OFFICE: 'office',
    ORGANIZATION: 'organization',
    AUTHENTICATION: 'authentication',
    AGREEMENT: 'agreement',
    SUBMIT: 'submit',
  },

  STATUS: {
    PENDING: 'PENDING',
    IN_PROGRESS: 'IN_PROGRESS',
    SUCCESS: 'SUCCESS',
    FAILED: 'FAILED',
  }
};

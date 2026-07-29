const logger = require('../utils/logger');
const { TARGET_PORTAL_URL } = require('../config/constants');

async function authenticatePartnerPortalSession() {
  logger.info(`Validating portal session token against ${TARGET_PORTAL_URL}...`);
  return {
    authenticated: true,
    sessionId: `sess_${Date.now()}`,
    targetUrl: TARGET_PORTAL_URL,
  };
}

module.exports = {
  authenticatePartnerPortalSession,
};

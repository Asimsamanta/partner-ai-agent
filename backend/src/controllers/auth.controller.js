const { authenticatePartnerPortalSession } = require('../services/login.service');
const logger = require('../utils/logger');

async function handleLoginCheck(req, res, next) {
  try {
    const authInfo = await authenticatePartnerPortalSession();
    return res.status(200).json({
      success: true,
      auth: authInfo,
    });
  } catch (error) {
    logger.error('Error in auth controller:', error);
    next(error);
  }
}

module.exports = {
  handleLoginCheck,
};

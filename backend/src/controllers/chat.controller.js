const { processChatMessage } = require('../services/ai.service');
const { createAndOnboardPartner } = require('../services/partner.service');
const logger = require('../utils/logger');

async function handleChatMessage(req, res, next) {
  try {
    const { message, history = [] } = req.body;

    if (!message || typeof message !== 'string') {
      return res.status(400).json({
        success: false,
        message: 'Request body must include a valid string "message".',
      });
    }

    logger.info(`Received chat message: "${message.substring(0, 80)}..."`);

    const aiResponse = await processChatMessage(message, history);

    let automationResult = null;
    if (aiResponse.triggerAutomation && aiResponse.partnerData) {
      logger.info('AI extracted partner data. Triggering Playwright automation flow...');
      const fullRes = await createAndOnboardPartner(aiResponse.partnerData);
      automationResult = fullRes?.automation || fullRes;
    }

    return res.status(200).json({
      success: true,
      reply: aiResponse.reply,
      triggerAutomation: aiResponse.triggerAutomation,
      partnerData: aiResponse.partnerData,
      automationResult,
    });
  } catch (error) {
    logger.error('Error handling chat message controller:', error);
    next(error);
  }
}

module.exports = {
  handleChatMessage,
};

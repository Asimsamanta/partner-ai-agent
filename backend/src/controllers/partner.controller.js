const { createAndOnboardPartner, getExecutionStatus, getAllPartners } = require('../services/partner.service');
const { validatePartnerDetails } = require('../utils/validator');
const logger = require('../utils/logger');

async function handleOnboardPartner(req, res, next) {
  try {
    const { partnerDetails } = req.body;

    if (!partnerDetails) {
      return res.status(400).json({
        success: false,
        message: 'Missing "partnerDetails" in request body.',
      });
    }

    const validation = validatePartnerDetails(partnerDetails);
    if (!validation.success) {
      return res.status(422).json({
        success: false,
        errors: validation.error.format(),
      });
    }

    logger.info(`Received direct request to onboard partner: ${partnerDetails.name}`);

    const result = await createAndOnboardPartner(partnerDetails);

    return res.status(201).json({
      success: true,
      partner: result.partner,
      automation: result.automation,
    });
  } catch (error) {
    logger.error('Error in handleOnboardPartner controller:', error);
    next(error);
  }
}

async function handleGetStatus(req, res, next) {
  try {
    const { executionId } = req.params;
    const status = getExecutionStatus(executionId);

    if (!status) {
      return res.status(404).json({
        success: false,
        message: `No execution found with ID ${executionId}`,
      });
    }

    return res.status(200).json({
      success: true,
      execution: status,
    });
  } catch (error) {
    logger.error('Error in handleGetStatus controller:', error);
    next(error);
  }
}

async function handleListPartners(req, res, next) {
  try {
    const partners = getAllPartners();
    return res.status(200).json({
      success: true,
      partners,
    });
  } catch (error) {
    logger.error('Error listing partners:', error);
    next(error);
  }
}

module.exports = {
  handleOnboardPartner,
  handleGetStatus,
  handleListPartners,
};

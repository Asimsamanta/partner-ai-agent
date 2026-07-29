const PartnerModel = require('../models/partner.model');
const { runPartnerOnboardingAutomation } = require('./playwright.service');
const logger = require('../utils/logger');

const partnerStore = new Map();
const executionStore = new Map();

async function createAndOnboardPartner(partnerData) {
  const partnerModel = new PartnerModel(partnerData);
  partnerStore.set(partnerModel.id, partnerModel.toJSON());
  
  logger.info(`Registered new partner record [ID: ${partnerModel.id}]`);

  const automationResult = await runPartnerOnboardingAutomation(partnerModel.toJSON());
  
  executionStore.set(automationResult.executionId, automationResult);
  
  if (automationResult.success) {
    partnerModel.status = 'COMPLETED';
  } else {
    partnerModel.status = 'FAILED';
  }
  
  partnerStore.set(partnerModel.id, partnerModel.toJSON());

  return {
    partner: partnerModel.toJSON(),
    automation: automationResult,
  };
}

function getExecutionStatus(executionId) {
  return executionStore.get(executionId) || null;
}

function getAllPartners() {
  return Array.from(partnerStore.values());
}

module.exports = {
  createAndOnboardPartner,
  getExecutionStatus,
  getAllPartners,
};

const BrowserManager = require('../automation/browser');
const { executeLoginStep } = require('../automation/login');
const { executeOfficeStep } = require('../automation/office');
const { executeOrganizationStep } = require('../automation/organization');
const { executeAuthenticationStep } = require('../automation/authentication');
const { executeAgreementStep } = require('../automation/agreement');
const { executeSubmitStep } = require('../automation/submit');
const { generateExecutionId } = require('../utils/helper');
const logger = require('../utils/logger');

async function runPartnerOnboardingAutomation(partnerData) {
  const executionId = generateExecutionId();
  logger.info(`Starting Playwright Automation Execution [ID: ${executionId}] for partner: ${partnerData.name}`);

  const browserManager = new BrowserManager();
  const completedSteps = [];
  const screenshots = [];
  const errors = [];

  try {
    const { page } = await browserManager.initialize();

    // 1. Login Step
    const loginRes = await executeLoginStep(page, partnerData, executionId);
    completedSteps.push('login');
    if (loginRes.screenshotUrl) screenshots.push(loginRes.screenshotUrl);

    // 2. Office Step
    const officeRes = await executeOfficeStep(page, partnerData, executionId);
    completedSteps.push('office');
    if (officeRes.screenshotUrl) screenshots.push(officeRes.screenshotUrl);

    // 3. Organization Step
    const orgRes = await executeOrganizationStep(page, partnerData, executionId);
    completedSteps.push('organization');
    if (orgRes.screenshotUrl) screenshots.push(orgRes.screenshotUrl);

    // 4. Authentication Step
    const authRes = await executeAuthenticationStep(page, partnerData, executionId);
    completedSteps.push('authentication');
    if (authRes.screenshotUrl) screenshots.push(authRes.screenshotUrl);

    // 5. Agreement Step
    const agreementRes = await executeAgreementStep(page, partnerData, executionId);
    completedSteps.push('agreement');
    if (agreementRes.screenshotUrl) screenshots.push(agreementRes.screenshotUrl);

    // 6. Submit Step
    const submitRes = await executeSubmitStep(page, partnerData, executionId);
    completedSteps.push('submit');
    if (submitRes.screenshotUrl) screenshots.push(submitRes.screenshotUrl);

    logger.info(`Playwright Automation Execution [ID: ${executionId}] finished successfully.`);

    return {
      executionId,
      success: true,
      partnerName: partnerData.name,
      stepsCompleted: completedSteps,
      totalSteps: 6,
      screenshots,
      errors: [],
      message: `Partner ${partnerData.name} onboarded successfully through Playwright browser automation!`,
    };
  } catch (error) {
    logger.error(`Error in automation execution [ID: ${executionId}]:`, error);
    errors.push(error.message || 'Automation step failed');

    return {
      executionId,
      success: false,
      partnerName: partnerData.name,
      stepsCompleted: completedSteps,
      totalSteps: 6,
      screenshots,
      errors,
      message: `Automation failed during execution: ${error.message}`,
    };
  } finally {
    await browserManager.close();
  }
}

module.exports = {
  runPartnerOnboardingAutomation,
};

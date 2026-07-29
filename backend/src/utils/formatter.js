function formatPartnerSummary(partnerData) {
  return `
🏢 **Partner Details Overview**:
- **Legal Business Name**: ${partnerData.name || 'N/A'}
- **Email**: ${partnerData.email || 'N/A'}
- **Phone**: ${partnerData.phone || 'N/A'}
- **Registered Office**: ${partnerData.officeAddress || 'N/A'}, ${partnerData.city || ''}, ${partnerData.state || ''} ${partnerData.postalCode || ''}
- **Tax Identification Number (EIN/GSTIN)**: ${partnerData.taxId || 'N/A'}
- **Business Entity Type**: ${partnerData.entityType || 'Corporation'}
- **Authorized Signer**: ${partnerData.signerName || 'N/A'} (${partnerData.signerTitle || 'Director'})
  `.trim();
}

function formatExecutionResult(executionId, steps, screenshots, errors = []) {
  return {
    executionId,
    timestamp: new Date().toISOString(),
    status: errors.length === 0 ? 'SUCCESS' : 'FAILED',
    stepsCompleted: steps,
    totalSteps: 6,
    screenshots,
    errors,
  };
}

module.exports = {
  formatPartnerSummary,
  formatExecutionResult,
};

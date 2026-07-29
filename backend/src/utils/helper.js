const fs = require('fs');

function generateExecutionId() {
  return `exec_${Date.now()}_${Math.random().toString(36).substring(2, 9)}`;
}

function ensureDirectoryExists(dirPath) {
  if (!fs.existsSync(dirPath)) {
    fs.mkdirSync(dirPath, { recursive: true });
  }
}

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

const path = require('path');

function getOrCreateSampleLogoPath() {
  const uploadsDir = path.join(__dirname, '../../uploads');
  ensureDirectoryExists(uploadsDir);
  const logoPath = path.join(uploadsDir, 'sample_logo.png');
  if (!fs.existsSync(logoPath)) {
    const pngBuffer = Buffer.from(
      'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==',
      'base64'
    );
    fs.writeFileSync(logoPath, pngBuffer);
  }
  return logoPath;
}

function getOrCreateSamplePdfPath() {
  const uploadsDir = path.join(__dirname, '../../uploads');
  ensureDirectoryExists(uploadsDir);
  const pdfPath = path.join(uploadsDir, 'sample_agreement.pdf');
  if (!fs.existsSync(pdfPath)) {
    fs.writeFileSync(pdfPath, '%PDF-1.4 %EOF');
  }
  return pdfPath;
}

module.exports = {
  generateExecutionId,
  ensureDirectoryExists,
  getOrCreateSampleLogoPath,
  getOrCreateSamplePdfPath,
  sleep,
};

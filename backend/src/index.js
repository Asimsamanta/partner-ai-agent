require('dotenv').config();
const { createServer } = require('./server');
const { PORT } = require('./config/constants');
const logger = require('./utils/logger');
const { ensureDirectoryExists } = require('./utils/helper');
const { PATHS } = require('./config/constants');

// Ensure required runtime directories exist
ensureDirectoryExists(PATHS.UPLOADS);
ensureDirectoryExists(PATHS.SCREENSHOTS);
ensureDirectoryExists(PATHS.LOGS);

const app = createServer();

const server = app.listen(PORT, () => {
  logger.info(`=================================================`);
  logger.info(`🚀 Partner AI Agent Backend Server active on PORT ${PORT}`);
  logger.info(`📡 Health Check URL: http://localhost:${PORT}/api/health`);
  logger.info(`=================================================`);
});

// Graceful process shutdown handling
process.on('SIGTERM', () => {
  logger.info('SIGTERM signal received. Closing HTTP server gracefully...');
  server.close(() => {
    logger.info('HTTP server closed. Process exiting.');
  });
});

process.on('unhandledRejection', (reason, promise) => {
  logger.error('Unhandled Rejection at:', promise, 'reason:', reason);
});

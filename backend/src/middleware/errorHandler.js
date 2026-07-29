const logger = require('../utils/logger');

function errorHandler(err, req, res, next) {
  logger.error(`Unhandled Express Error: ${err.message}`, { stack: err.stack, url: req.originalUrl });

  const statusCode = res.statusCode !== 200 ? res.statusCode : 500;
  
  res.status(statusCode).json({
    success: false,
    message: err.message || 'Internal Server Error',
    stack: process.env.NODE_ENV === 'production' ? null : err.stack,
  });
}

module.exports = errorHandler;

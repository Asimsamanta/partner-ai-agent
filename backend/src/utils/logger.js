const winston = require('winston');
const fs = require('fs');
const path = require('path');
const { PATHS } = require('../config/constants');

// Ensure log directory exists
if (!fs.existsSync(PATHS.LOGS)) {
  fs.mkdirSync(PATHS.LOGS, { recursive: true });
}

const logger = winston.createLogger({
  level: 'info',
  format: winston.format.combine(
    winston.format.timestamp({ format: 'YYYY-MM-DD HH:mm:ss' }),
    winston.format.printf(({ timestamp, level, message, ...meta }) => {
      const metaString = Object.keys(meta).length ? JSON.stringify(meta, null, 2) : '';
      return `[${timestamp}] [${level.toUpperCase()}]: ${message} ${metaString}`;
    })
  ),
  transports: [
    new winston.transports.Console({
      format: winston.format.combine(
        winston.format.colorize(),
        winston.format.printf(({ timestamp, level, message }) => `[${timestamp}] ${level}: ${message}`)
      ),
    }),
    new winston.transports.File({ filename: path.join(PATHS.LOGS, 'error.log'), level: 'error' }),
    new winston.transports.File({ filename: path.join(PATHS.LOGS, 'combined.log') }),
  ],
});

module.exports = logger;

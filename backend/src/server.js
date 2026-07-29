const express = require('express');
const cors = require('cors');
const path = require('path');
const { CLIENT_URL, PATHS } = require('./config/constants');
const errorHandler = require('./middleware/errorHandler');
const chatRoutes = require('./routes/chat.routes');
const authRoutes = require('./routes/auth.routes');
const partnerRoutes = require('./routes/partner.routes');
const portalRoutes = require('./routes/portal.routes');
const logger = require('./utils/logger');

function createServer() {
  const app = express();

  // Middleware
  app.use(cors({ origin: [CLIENT_URL, 'http://localhost:3000'], credentials: true }));
  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));

  // Static directory serving for screenshot audit trail
  app.use('/screenshots', express.static(PATHS.SCREENSHOTS));
  app.use('/uploads', express.static(PATHS.UPLOADS));

  // Mock Portal route for Playwright automated UI workflow
  app.use('/mock-portal', portalRoutes);

  // Health check endpoint
  app.get('/api/health', (req, res) => {
    res.status(200).json({
      status: 'ok',
      service: 'Partner AI Agent Backend API',
      timestamp: new Date().toISOString(),
      uptime: process.uptime(),
    });
  });

  // API Route Dispatchers
  app.use('/api/chat', chatRoutes);
  app.use('/api/auth', authRoutes);
  app.use('/api/partner', partnerRoutes);

  // Global Error Handler
  app.use(errorHandler);

  return app;
}

module.exports = {
  createServer,
};

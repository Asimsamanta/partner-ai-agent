const express = require('express');
const { handleOnboardPartner, handleGetStatus, handleListPartners } = require('../controllers/partner.controller');

const router = express.Router();

// POST /api/partner/onboard
router.post('/onboard', handleOnboardPartner);

// GET /api/partner/status/:executionId
router.get('/status/:executionId', handleGetStatus);

// GET /api/partner/list
router.get('/list', handleListPartners);

module.exports = router;

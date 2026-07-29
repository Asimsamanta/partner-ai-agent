const express = require('express');
const { handleLoginCheck } = require('../controllers/auth.controller');

const router = express.Router();

// GET /api/auth/session
router.get('/session', handleLoginCheck);

module.exports = router;

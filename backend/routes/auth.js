const express = require('express');
const { testAuthentication } = require('../controllers/authController');

const router = express.Router();

// Test authentication endpoint
router.post('/test', testAuthentication);

module.exports = router;

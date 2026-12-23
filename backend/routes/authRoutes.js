const express = require('express');
const router = express.Router();
const { login, verifyAuth } = require('../controllers/authController');
const { requireAdminAuth } = require('../middleware/authMiddleware');

router.post('/login', login);
router.get('/verify', requireAdminAuth, verifyAuth);

module.exports = router;

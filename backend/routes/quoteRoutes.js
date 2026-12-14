const express = require('express');
const router = express.Router();
const { submitQuote, getQuotes, updateQuoteStatus, deleteQuote } = require('../controllers/quoteController');
const { requireAdminAuth } = require('../middleware/authMiddleware');

// Public route to submit quote
router.post('/', submitQuote);

// Admin routes
router.get('/', requireAdminAuth, getQuotes);
router.patch('/:id/status', requireAdminAuth, updateQuoteStatus);
router.delete('/:id', requireAdminAuth, deleteQuote);

module.exports = router;

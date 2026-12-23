const express = require('express');
const fs = require('fs');
const path = require('path');
const router = express.Router();
const { submitQuote, getQuotes, updateQuoteStatus, deleteQuote } = require('../controllers/quoteController');
const { requireAdminAuth } = require('../middleware/authMiddleware');

// Public route to upload generated quotation PDF for WhatsApp sharing link
router.post('/upload-pdf', (req, res) => {
  try {
    const { fileName, pdfBase64 } = req.body || {};
    if (!pdfBase64 || typeof pdfBase64 !== 'string') {
      return res.status(400).json({ success: false, message: 'pdfBase64 is required.' });
    }
    const cleanBase64 = pdfBase64.replace(/^data:application\/pdf;base64,/, '');
    const safeBase = (fileName || 'Quotation-Request.pdf').replace(/[^a-zA-Z0-9._-]/g, '_');
    const uniqueName = `${Date.now()}-${safeBase}`;
    const outDir = path.join(__dirname, '..', 'uploads', 'quotations');
    fs.mkdirSync(outDir, { recursive: true });
    fs.writeFileSync(path.join(outDir, uniqueName), Buffer.from(cleanBase64, 'base64'));
    res.json({ success: true, url: `/uploads/quotations/${uniqueName}` });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// Public route to submit quote
router.post('/', submitQuote);

// Admin routes
router.get('/', requireAdminAuth, getQuotes);
router.patch('/:id/status', requireAdminAuth, updateQuoteStatus);
router.delete('/:id', requireAdminAuth, deleteQuote);

module.exports = router;

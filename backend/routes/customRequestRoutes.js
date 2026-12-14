const express = require('express');
const router = express.Router();
const upload = require('../middleware/uploadMiddleware');
const {
  submitCustomRequest,
  getCustomRequests,
  updateCustomRequestStatus,
  deleteCustomRequest
} = require('../controllers/customRequestController');
const { requireAdminAuth } = require('../middleware/authMiddleware');

// Public route to submit custom design (with optional image file upload)
router.post('/', upload.single('referenceImageFile'), submitCustomRequest);

// Admin routes
router.get('/', requireAdminAuth, getCustomRequests);
router.patch('/:id/status', requireAdminAuth, updateCustomRequestStatus);
router.delete('/:id', requireAdminAuth, deleteCustomRequest);

module.exports = router;

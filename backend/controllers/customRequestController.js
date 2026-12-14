const CustomDesignRequest = require('../models/CustomDesignRequest');
const { sendCustomDesignNotification } = require('../services/emailService');
const mongoose = require('mongoose');

let localCustomRequests = [
  {
    id: 'req-201',
    customerName: 'Dhammika Fernando',
    phone: '+94 77 345 6789',
    email: 'dhammika@fernando.design',
    itemType: 'Curved Grand Staircase Railing & Newel Post',
    dimensions: 'Approx 14 steps, 36 inch balustrade height',
    preferredWood: 'Nadun (නැදුන්) or Ceylon Teak',
    budgetRange: '$2,500 - $4,000',
    description: 'Looking to build a continuous spiral balustrade handrail with fluted spindle balusters inspired by a boutique hotel in Nuwara Eliya. See reference sketch attached.',
    referenceImage: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=600&q=80',
    status: 'In Progress',
    createdAt: new Date(Date.now() - 3600000 * 48)
  }
];

const isMongoActive = () => mongoose.connection.readyState === 1;

/**
 * POST /api/custom-requests - Submit bespoke design request with optional image
 */
async function submitCustomRequest(req, res) {
  try {
    const { customerName, phone, email, itemType, dimensions, preferredWood, budgetRange, description } = req.body;

    if (!customerName || !phone || !email || !description) {
      return res.status(400).json({ success: false, message: 'Name, phone, email, and description are required.' });
    }

    let referenceImage = '';
    if (req.file) {
      // Relative URL served through express static
      referenceImage = `/uploads/${req.file.filename}`;
    } else if (req.body.referenceImage) {
      referenceImage = req.body.referenceImage;
    }

    const newRequest = {
      id: 'req-' + Date.now(),
      customerName,
      phone,
      email,
      itemType: itemType || 'Custom Bespoke Wood Item',
      dimensions: dimensions || '',
      preferredWood: preferredWood || 'Any High Durability Hardwood',
      budgetRange: budgetRange || 'Flexible',
      description,
      referenceImage,
      status: 'New',
      createdAt: new Date(),
      updatedAt: new Date()
    };

    let saved = newRequest;
    if (isMongoActive()) {
      saved = await CustomDesignRequest.create(newRequest);
    } else {
      localCustomRequests.unshift(newRequest);
    }

    sendCustomDesignNotification(saved).catch(err => console.error('Email error:', err));

    res.status(201).json({
      success: true,
      message: 'Your custom woodwork design inquiry has been submitted! Our design team will review your sketch.',
      data: saved
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
}

/**
 * GET /api/custom-requests - Admin: View all custom design requests
 */
async function getCustomRequests(req, res) {
  try {
    const { status } = req.query;

    if (isMongoActive()) {
      const query = status && status !== 'all' ? { status } : {};
      const requests = await CustomDesignRequest.find(query).sort({ createdAt: -1 });
      return res.json({ success: true, count: requests.length, data: requests });
    }

    let result = [...localCustomRequests];
    if (status && status !== 'all') {
      result = result.filter(r => r.status === status);
    }
    res.json({ success: true, count: result.length, data: result });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
}

/**
 * PATCH /api/custom-requests/:id/status - Admin: Update status
 */
async function updateCustomRequestStatus(req, res) {
  try {
    const { id } = req.params;
    const { status } = req.body;

    if (!['New', 'In Progress', 'Completed', 'Cancelled'].includes(status)) {
      return res.status(400).json({ success: false, message: 'Invalid status value.' });
    }

    if (isMongoActive()) {
      const updated = await CustomDesignRequest.findOneAndUpdate({ id }, { status, updatedAt: new Date() }, { new: true });
      if (!updated) return res.status(404).json({ success: false, message: 'Request not found' });
      return res.json({ success: true, data: updated });
    }

    const item = localCustomRequests.find(r => r.id === id);
    if (!item) return res.status(404).json({ success: false, message: 'Request not found' });

    item.status = status;
    item.updatedAt = new Date();
    res.json({ success: true, data: item });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
}

/**
 * DELETE /api/custom-requests/:id - Admin: Delete request
 */
async function deleteCustomRequest(req, res) {
  try {
    const { id } = req.params;

    if (isMongoActive()) {
      const deleted = await CustomDesignRequest.findOneAndDelete({ id });
      if (!deleted) return res.status(404).json({ success: false, message: 'Request not found' });
      return res.json({ success: true, message: 'Custom request removed.' });
    }

    const index = localCustomRequests.findIndex(r => r.id === id);
    if (index === -1) return res.status(404).json({ success: false, message: 'Request not found' });

    localCustomRequests.splice(index, 1);
    res.json({ success: true, message: 'Custom request removed.' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
}

module.exports = {
  submitCustomRequest,
  getCustomRequests,
  updateCustomRequestStatus,
  deleteCustomRequest
};

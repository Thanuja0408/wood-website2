const QuoteRequest = require('../models/QuoteRequest');
const { sendQuoteNotification } = require('../services/emailService');
const mongoose = require('mongoose');

let localQuotes = [
  {
    id: 'quote-101',
    customerName: 'Sunil Perera',
    phone: '+94 77 987 6543',
    email: 'sunil.perera@gmail.com',
    productId: 'door-01',
    productName: 'Architectural Teak Pivot Entry Door',
    category: 'doors',
    dimensions: { width: 48, height: 96, thickness: 2.25, unit: 'inches' },
    selectedWood: 'Teak (තේක්ක)',
    finish: 'Natural Matte Oil',
    extraNotes: 'Need German pivot hardware and heavy brass handles included. Delivery to Kandy.',
    estimatedPrice: 850,
    status: 'New',
    createdAt: new Date(Date.now() - 3600000 * 2)
  },
  {
    id: 'quote-102',
    customerName: 'Anoma Jayasinghe',
    phone: '+94 71 555 1212',
    email: 'anoma.j@sltnet.lk',
    productId: 'bed-01',
    productName: 'Minimalist Floating Teak King Platform Bed',
    category: 'beds',
    dimensions: { width: 76, height: 42, thickness: 80, unit: 'inches' },
    selectedWood: 'Nadun (නැදුන්)',
    finish: 'Satin Polyurethane',
    extraNotes: 'Would like matching bedside floating ledges with hidden wireless phone charger cutouts.',
    estimatedPrice: 1350,
    status: 'In Progress',
    createdAt: new Date(Date.now() - 3600000 * 24)
  }
];

const isMongoActive = () => mongoose.connection.readyState === 1;

/**
 * POST /api/quotes - Submit new quote request
 */
async function submitQuote(req, res) {
  try {
    const data = req.body;
    if (!data.customerName || !data.phone || !data.email) {
      return res.status(400).json({ success: false, message: 'Name, phone, and email are required fields.' });
    }

    const newQuote = {
      id: 'quote-' + Date.now(),
      customerName: data.customerName,
      phone: data.phone,
      email: data.email,
      productId: data.productId || '',
      productName: data.productName || 'Custom Woodwork',
      category: data.category || 'doors',
      dimensions: {
        width: Number(data.width) || Number(data.dimensions?.width) || 36,
        height: Number(data.height) || Number(data.dimensions?.height) || 84,
        thickness: Number(data.thickness) || Number(data.dimensions?.thickness) || 1.75,
        unit: data.unit || data.dimensions?.unit || 'inches'
      },
      selectedWood: data.selectedWood || 'Teak Wood',
      finish: data.finish || 'Natural Clear Polyurethane',
      extraNotes: data.extraNotes || '',
      estimatedPrice: Number(data.estimatedPrice) || 0,
      status: 'New',
      createdAt: new Date(),
      updatedAt: new Date()
    };

    let savedRecord = newQuote;
    if (isMongoActive()) {
      savedRecord = await QuoteRequest.create(newQuote);
    } else {
      localQuotes.unshift(newQuote);
    }

    // Trigger email notification asynchronously
    sendQuoteNotification(savedRecord).catch(err => console.error('Email notify error:', err));

    res.status(201).json({
      success: true,
      message: 'Quote request submitted successfully! Our master carpenter will contact you shortly.',
      data: savedRecord
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
}

/**
 * GET /api/quotes - Admin: View all quote requests
 */
async function getQuotes(req, res) {
  try {
    const { status } = req.query;

    if (isMongoActive()) {
      const query = status && status !== 'all' ? { status } : {};
      const quotes = await QuoteRequest.find(query).sort({ createdAt: -1 });
      return res.json({ success: true, count: quotes.length, data: quotes });
    }

    let result = [...localQuotes];
    if (status && status !== 'all') {
      result = result.filter(q => q.status === status);
    }
    res.json({ success: true, count: result.length, data: result });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
}

/**
 * PATCH /api/quotes/:id/status - Admin: Update status (New / In Progress / Completed / Cancelled)
 */
async function updateQuoteStatus(req, res) {
  try {
    const { id } = req.params;
    const { status } = req.body;

    if (!['New', 'In Progress', 'Completed', 'Cancelled'].includes(status)) {
      return res.status(400).json({ success: false, message: 'Invalid status value.' });
    }

    if (isMongoActive()) {
      const updated = await QuoteRequest.findOneAndUpdate({ id }, { status, updatedAt: new Date() }, { new: true });
      if (!updated) return res.status(404).json({ success: false, message: 'Quote not found' });
      return res.json({ success: true, data: updated });
    }

    const item = localQuotes.find(q => q.id === id);
    if (!item) return res.status(404).json({ success: false, message: 'Quote not found' });

    item.status = status;
    item.updatedAt = new Date();
    res.json({ success: true, data: item });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
}

/**
 * DELETE /api/quotes/:id - Admin: Delete quote
 */
async function deleteQuote(req, res) {
  try {
    const { id } = req.params;

    if (isMongoActive()) {
      const deleted = await QuoteRequest.findOneAndDelete({ id });
      if (!deleted) return res.status(404).json({ success: false, message: 'Quote not found' });
      return res.json({ success: true, message: 'Quote request removed.' });
    }

    const index = localQuotes.findIndex(q => q.id === id);
    if (index === -1) return res.status(404).json({ success: false, message: 'Quote not found' });

    localQuotes.splice(index, 1);
    res.json({ success: true, message: 'Quote request removed.' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
}

module.exports = {
  submitQuote,
  getQuotes,
  updateQuoteStatus,
  deleteQuote
};

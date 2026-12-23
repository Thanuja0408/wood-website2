const mongoose = require('mongoose');

const quoteRequestSchema = new mongoose.Schema({
  id: { type: String, required: true, unique: true },
  customerName: { type: String, required: true },
  phone: { type: String, required: true },
  email: { type: String, required: true },
  productId: { type: String, default: '' },
  productName: { type: String, default: 'Custom Wood Item' },
  category: { type: String, default: 'doors' },
  dimensions: {
    width: { type: Number, required: true },
    height: { type: Number, required: true },
    thickness: { type: Number, required: true },
    unit: { type: String, default: 'inches' }
  },
  selectedWood: { type: String, required: true },
  finish: { type: String, default: 'Natural Clear Coat' },
  extraNotes: { type: String, default: '' },
  estimatedPrice: { type: Number, default: 0 },
  status: {
    type: String,
    enum: ['New', 'In Progress', 'Completed', 'Cancelled'],
    default: 'New'
  },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
});

module.exports = mongoose.models.QuoteRequest || mongoose.model('QuoteRequest', quoteRequestSchema);

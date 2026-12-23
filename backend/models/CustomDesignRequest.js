const mongoose = require('mongoose');

const customDesignRequestSchema = new mongoose.Schema({
  id: { type: String, required: true, unique: true },
  customerName: { type: String, required: true },
  phone: { type: String, required: true },
  email: { type: String, required: true },
  itemType: { type: String, required: true },
  dimensions: { type: String, default: '' },
  preferredWood: { type: String, default: 'Any Recommended Hardwood' },
  budgetRange: { type: String, default: 'Flexible' },
  description: { type: String, required: true },
  referenceImage: { type: String, default: '' },
  status: {
    type: String,
    enum: ['New', 'In Progress', 'Completed', 'Cancelled'],
    default: 'New'
  },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
});

module.exports = mongoose.models.CustomDesignRequest || mongoose.model('CustomDesignRequest', customDesignRequestSchema);

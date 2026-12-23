const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  id: { type: String, required: true, unique: true },
  name: { type: String, required: true },
  category: { type: String, required: true, enum: ['doors', 'windows', 'frames', 'beds', 'other'] },
  categoryName: { type: String, required: true },
  woodTypes: [{ type: String }],
  defaultDimensions: {
    width: { type: Number, default: 36 },
    height: { type: Number, default: 84 },
    thickness: { type: Number, default: 1.75 },
    unit: { type: String, default: 'inches' }
  },
  basePrice: { type: Number, required: true },
  shortDescription: { type: String, required: true },
  fullDescription: { type: String, required: true },
  images: [{ type: String }],
  isFeatured: { type: Boolean, default: false },
  availableFinishes: [{ type: String }],
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
});

module.exports = mongoose.models.Product || mongoose.model('Product', productSchema);

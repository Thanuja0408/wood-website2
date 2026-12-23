const mongoose = require('mongoose');

const SiteDataSchema = new mongoose.Schema({
  key: {
    type: String,
    required: true,
    unique: true,
    default: 'main'
  },
  products: {
    type: Array,
    default: []
  },
  materials: {
    type: Array,
    default: []
  },
  siteSettings: {
    type: Object,
    default: {}
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('SiteData', SiteDataSchema);

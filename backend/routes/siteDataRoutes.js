const express = require('express');
const fs = require('fs');
const path = require('path');
const mongoose = require('mongoose');
const SiteData = require('../models/SiteData');
const { requireAdminAuth } = require('../middleware/authMiddleware');

const router = express.Router();
const DATA_FILE = path.join(__dirname, '..', 'data', 'site-data.json');

function readFileStore() {
  try {
    if (fs.existsSync(DATA_FILE)) {
      const raw = fs.readFileSync(DATA_FILE, 'utf8');
      return JSON.parse(raw);
    }
  } catch (err) {
    console.warn('Could not read site-data.json:', err.message);
  }
  return null;
}

function writeFileStore(payload) {
  try {
    fs.mkdirSync(path.dirname(DATA_FILE), { recursive: true });
    fs.writeFileSync(DATA_FILE, JSON.stringify(payload, null, 2), 'utf8');
  } catch (err) {
    console.warn('Could not write site-data.json:', err.message);
  }
}

/**
 * GET /api/site-data
 * Public endpoint — returns published products, materials, and siteSettings for all visitors.
 */
router.get('/', async (req, res) => {
  try {
    if (mongoose.connection.readyState === 1) {
      const doc = await SiteData.findOne({ key: 'main' }).lean();
      if (doc) {
        return res.json({
          success: true,
          source: 'mongodb',
          data: {
            products: doc.products || [],
            materials: doc.materials || [],
            siteSettings: doc.siteSettings || {},
            updatedAt: doc.updatedAt
          }
        });
      }
    }

    const fileData = readFileStore();
    return res.json({
      success: true,
      source: fileData ? 'file' : 'none',
      data: fileData
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

/**
 * PUT /api/site-data
 * Admin-only endpoint — publishes edited products, materials, and siteSettings to all visitors.
 */
router.put('/', requireAdminAuth, async (req, res) => {
  try {
    const { products, materials, siteSettings } = req.body || {};
    const payload = {
      products: Array.isArray(products) ? products : [],
      materials: Array.isArray(materials) ? materials : [],
      siteSettings: siteSettings && typeof siteSettings === 'object' ? siteSettings : {},
      updatedAt: new Date().toISOString()
    };

    writeFileStore(payload);

    if (mongoose.connection.readyState === 1) {
      await SiteData.findOneAndUpdate(
        { key: 'main' },
        { ...payload, key: 'main', updatedAt: new Date() },
        { upsert: true, new: true }
      );
    }

    res.json({
      success: true,
      message: 'Website changes published to all users.',
      data: payload
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

module.exports = router;

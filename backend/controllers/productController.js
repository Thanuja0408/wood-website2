const Product = require('../models/Product');
const { sampleProducts } = require('../data/seedProducts');
const mongoose = require('mongoose');

// In-memory fallback repository if MongoDB is disconnected
let localProducts = [...sampleProducts];

const isMongoActive = () => mongoose.connection.readyState === 1;

/**
 * GET /api/products
 * Query params: category, wood, search, featured
 */
async function getProducts(req, res) {
  try {
    const { category, wood, search, featured } = req.query;

    if (isMongoActive()) {
      const query = {};
      if (category && category !== 'all') query.category = category;
      if (wood && wood !== 'all') query.woodTypes = { $regex: wood, $options: 'i' };
      if (featured === 'true') query.isFeatured = true;
      if (search) {
        query.$or = [
          { name: { $regex: search, $options: 'i' } },
          { shortDescription: { $regex: search, $options: 'i' } },
          { fullDescription: { $regex: search, $options: 'i' } }
        ];
      }

      const products = await Product.find(query).sort({ createdAt: -1 });
      return res.json({ success: true, count: products.length, data: products });
    }

    // In-memory filtering fallback
    let filtered = [...localProducts];
    if (category && category !== 'all') {
      filtered = filtered.filter(p => p.category.toLowerCase() === category.toLowerCase());
    }
    if (wood && wood !== 'all') {
      filtered = filtered.filter(p => p.woodTypes.some(w => w.toLowerCase().includes(wood.toLowerCase())));
    }
    if (featured === 'true') {
      filtered = filtered.filter(p => p.isFeatured);
    }
    if (search) {
      const s = search.toLowerCase();
      filtered = filtered.filter(p =>
        p.name.toLowerCase().includes(s) ||
        p.shortDescription.toLowerCase().includes(s) ||
        p.fullDescription.toLowerCase().includes(s)
      );
    }

    res.json({ success: true, count: filtered.length, data: filtered });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
}

/**
 * GET /api/products/:id
 */
async function getProductById(req, res) {
  try {
    const { id } = req.params;

    if (isMongoActive()) {
      const product = await Product.findOne({ id });
      if (!product) {
        return res.status(404).json({ success: false, message: 'Product not found' });
      }
      return res.json({ success: true, data: product });
    }

    const product = localProducts.find(p => p.id === id);
    if (!product) {
      return res.status(404).json({ success: false, message: 'Product not found' });
    }
    res.json({ success: true, data: product });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
}

/**
 * POST /api/products (Admin Only)
 */
async function createProduct(req, res) {
  try {
    const productData = req.body;
    if (!productData.id) {
      productData.id = 'prod-' + Date.now();
    }

    if (isMongoActive()) {
      const created = await Product.create(productData);
      return res.status(201).json({ success: true, data: created });
    }

    localProducts.unshift(productData);
    res.status(201).json({ success: true, data: productData });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
}

/**
 * PUT /api/products/:id (Admin Only)
 */
async function updateProduct(req, res) {
  try {
    const { id } = req.params;

    if (isMongoActive()) {
      const updated = await Product.findOneAndUpdate({ id }, req.body, { new: true });
      if (!updated) return res.status(404).json({ success: false, message: 'Product not found' });
      return res.json({ success: true, data: updated });
    }

    const index = localProducts.findIndex(p => p.id === id);
    if (index === -1) return res.status(404).json({ success: false, message: 'Product not found' });

    localProducts[index] = { ...localProducts[index], ...req.body, updatedAt: new Date() };
    res.json({ success: true, data: localProducts[index] });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
}

/**
 * DELETE /api/products/:id (Admin Only)
 */
async function deleteProduct(req, res) {
  try {
    const { id } = req.params;

    if (isMongoActive()) {
      const deleted = await Product.findOneAndDelete({ id });
      if (!deleted) return res.status(404).json({ success: false, message: 'Product not found' });
      return res.json({ success: true, message: 'Product deleted successfully' });
    }

    const index = localProducts.findIndex(p => p.id === id);
    if (index === -1) return res.status(404).json({ success: false, message: 'Product not found' });

    localProducts.splice(index, 1);
    res.json({ success: true, message: 'Product deleted successfully' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
}

module.exports = {
  getProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct
};

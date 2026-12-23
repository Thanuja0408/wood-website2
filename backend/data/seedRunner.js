const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Product = require('../models/Product');
const { sampleProducts } = require('./seedProducts');

dotenv.config();

async function seedDatabase() {
  const uri = process.env.MONGODB_URI;
  if (!uri || uri.includes('<username>')) {
    console.error('❌ MONGODB_URI is not set in backend/.env. Please configure your connection string before seeding.');
    process.exit(1);
  }

  try {
    await mongoose.connect(uri);
    console.log('✅ Connected to MongoDB. Seeding initial woodwork products...');

    await Product.deleteMany({});
    console.log('🧹 Cleared existing products collection.');

    const inserted = await Product.insertMany(sampleProducts);
    console.log(`✨ Successfully seeded ${inserted.length} woodwork products!`);

    await mongoose.disconnect();
    console.log('🚪 Disconnected from database. Seed process complete.');
    process.exit(0);
  } catch (err) {
    console.error('❌ Seeding failed:', err);
    process.exit(1);
  }
}

seedDatabase();

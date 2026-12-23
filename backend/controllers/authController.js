const jwt = require('jsonwebtoken');
const { JWT_SECRET } = require('../middleware/authMiddleware');

const ADMIN_USER = process.env.ADMIN_USERNAME || 'admin';
const ADMIN_PASS = process.env.ADMIN_PASSWORD || 'woodcraft2026!';

/**
 * POST /api/auth/login
 */
async function login(req, res) {
  try {
    const { username, password } = req.body;

    if (!username || !password) {
      return res.status(400).json({ success: false, message: 'Username and password are required.' });
    }

    if (username === ADMIN_USER && password === ADMIN_PASS) {
      const token = jwt.sign(
        { username, role: 'admin' },
        JWT_SECRET,
        { expiresIn: '7d' }
      );

      return res.json({
        success: true,
        message: 'Authentication successful',
        token,
        user: { username, role: 'admin' }
      });
    }

    return res.status(401).json({ success: false, message: 'Invalid admin credentials.' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
}

/**
 * GET /api/auth/verify
 */
async function verifyAuth(req, res) {
  // If request made it past authMiddleware, user is authenticated
  res.json({ success: true, user: req.user });
}

module.exports = {
  login,
  verifyAuth
};

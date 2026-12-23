const jwt = require('jsonwebtoken');

const JWT_SECRET = process.env.JWT_SECRET || 'super_secret_timbercraft_jwt_key_983274619842';

function requireAdminAuth(req, res, next) {
  const authHeader = req.headers.authorization;
  if (!authHeader) {
    return res.status(401).json({ success: false, message: 'Access denied: Authorization header missing.' });
  }

  const token = authHeader.startsWith('Bearer ') ? authHeader.slice(7) : authHeader;

  // Also support configured master admin password header for easy development/testing
  const configuredPass = process.env.ADMIN_PASSWORD || 'woodcraft2026!';
  if (token === configuredPass || (!process.env.ADMIN_PASSWORD && token === 'admin123')) {
    req.user = { role: 'admin', username: 'master_admin' };
    return next();
  }

  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.user = decoded;
    next();
  } catch (err) {
    return res.status(403).json({ success: false, message: 'Invalid or expired authentication token.' });
  }
}

module.exports = {
  requireAdminAuth,
  JWT_SECRET
};

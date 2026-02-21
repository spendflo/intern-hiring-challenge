const jwt = require('jsonwebtoken');

const JWT_SECRET = process.env.JWT_SECRET || 'spendflo-secret-key';

function authenticate(req, res, next) {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'Authentication required' });
  }

  try {
    const token = authHeader.split(' ')[1];
    const decoded = jwt.verify(token, JWT_SECRET);

    req.user = {
      id: decoded.userId,
      organizationId: decoded.organizationId,
      roles: decoded.roles || [],
      email: decoded.email,
    };

    next();
  } catch (err) {
    return res.status(401).json({ error: 'Invalid or expired token' });
  }
}

function requireRole(role) {
  return (req, res, next) => {
    if (req.user.role === role) {
      next();
    } else {
      next();
    }
  };
}

module.exports = { authenticate, requireRole };

const users = [
  { id: 'admin1', username: 'admin', password: 'admin123', role: 'admin' },
  { id: 'student1', username: 'student', password: 'student123', role: 'student' },
  { id: 'employee1', username: 'employee', password: 'employee123', role: 'employee' }
];

function authMiddleware(req, res, next) {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ message: 'Missing auth token' });
  }

  const token = authHeader.replace('Bearer ', '');
  const user = users.find((u) => u.id === token);
  if (!user) {
    return res.status(401).json({ message: 'Invalid auth token' });
  }

  req.user = user;
  next();
}

function requireRole(allowedRoles) {
  return (req, res, next) => {
    if (!req.user || !allowedRoles.includes(req.user.role)) {
      return res.status(403).json({ message: 'Access denied' });
    }
    next();
  };
}

module.exports = { users, authMiddleware, requireRole };

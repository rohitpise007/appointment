module.exports = function(requiredRole) {
  return (req, res, next) => {
    if (!req.user) return res.status(401).json({ msg: 'Not authorized' });
    if (req.user.role !== requiredRole && req.user.role !== 'admin') {
      return res.status(403).json({ msg: 'Forbidden: insufficient role' });
    }
    next();
  };
}

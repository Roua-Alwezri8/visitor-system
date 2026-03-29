module.exports = function requireRole(...roles) {
  return (req, res, next) => {
    const userRole = req.user.role?.toLowerCase();
    const allowed = roles.map(r => r.toLowerCase());

    if (!allowed.includes(userRole)) {
      return res.status(403).json({
        error: "Access denied",
        role: req.user.role
      });
    }

    next();
  };
};
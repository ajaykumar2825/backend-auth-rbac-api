const ApiResponse = require('../utils/apiResponse');

const requireRole = (...roles) => {
  return (req, res, next) => {
    if (!roles.includes(req.user.role)) {
      return ApiResponse.error(res, 'Forbidden: insufficient permissions.', 403);
    }
    next();
  };
};

module.exports = requireRole;
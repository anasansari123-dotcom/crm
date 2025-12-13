const jwt = require("jsonwebtoken");
const throwError = require("../utils/throwError");

module.exports = (req, res, next) => {
  try {
    const token = req.headers.authorization;
    if (!token) return next(throwError("No token provided", 401));

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    next();
  } catch {
    next(throwError("Invalid Token", 401));
  }
};

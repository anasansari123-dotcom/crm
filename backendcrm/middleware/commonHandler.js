//  Success
const ERROR = require("../utils/errorMessages");
exports.sendSuccess = (res, data, message = "Success") => {
  return res.status(200).json({
    success: true,
    message,
    data,
  });
};

//  Error
exports.sendError = (err, req, res, next) => {
  const statusCode = err.statusCode || 500;

  res.status(statusCode).json({
    success: false,
  message: err.message || ERROR.SERVER.INTERNAL_ERROR.message,
//   status:ERROR.SERVER.INTERNAL_ERROR.status
  });
};

//  Wrong API
exports.notFound = (req, res) => {
  res.status(404).json({
    success: false,
     message: err.message || ERROR.API.API_NOT_FOUND,
  });
};

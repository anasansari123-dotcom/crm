const User = require("../../models/userModel");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const throwError = require("../../utils/throwError");
const { sendSuccess } = require("../../middleware/commonHandler");
const ERROR = require("../../utils/errorMessages");

//  Admin Login
exports.adminLogin = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    const admin = await User.findOne({ email, role: "admin" });
    if (!admin) return next(throwError(ERROR.AUTH.ADMIN_NOT_FOUND, 404));

    const match = await bcrypt.compare(password, admin.password);
    if (!match) return next(throwError(ERROR.AUTH.WRONG_PASSWORD, 401));

    const token = jwt.sign(
      { id: admin._id, role: "admin" },
      process.env.JWT_SECRET
    );

    sendSuccess(res, { token, admin }, ERROR.AUTH.ADMIN_LOGIN_SUCCESS);
  } catch (err) {
    next(err);
  }
};

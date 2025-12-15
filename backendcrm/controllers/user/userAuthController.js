const User = require("../../models/userModel");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const throwError = require("../../utils/throwError");
const { sendSuccess } = require("../../middleware/commonHandler");
const ERROR = require("../../utils/errorMessages");
const validatePassword = require("../../utils/validator");
const generateResetToken = require("../../utils/generateResetToken");
// User Register
exports.register = async (req, res, next) => {
  try {
    const { name, email, password } = req.body;

    if (!email || !password)
      return next(
         throwError(
          ERROR.AUTH.EMAIL_PASSWORD_REQUIRED.message,
          ERROR.AUTH.EMAIL_PASSWORD_REQUIRED.status
        )
    );
  if (!validatePassword(password)) {
      return next(
        throwError(
          ERROR.AUTH.INVALID_PASSWORD.message,
          ERROR.AUTH.INVALID_PASSWORD.status
        )
      );
    }
    const exist = await User.findOne({ email });
    if (exist) return next(throwError(
          ERROR.AUTH.USER_ALREADY_EXISTS.message,
          ERROR.AUTH.USER_ALREADY_EXISTS.status
        ));

    const hash = await bcrypt.hash(password, 10);

    const user = await User.create({
      name,
      email,
      password: hash,
      role: "user",
    });

    sendSuccess(res, user, ERROR.AUTH.REGISTER_SUCCESS);
  } catch (err) {
    next(err);
  }
};

//  User Login
exports.login = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email, role: "user" });
    if (!user) return next(  throwError(
          ERROR.AUTH.USER_NOT_FOUND.message,
          ERROR.AUTH.USER_NOT_FOUND.status
        ));

    const match = await bcrypt.compare(password, user.password);
    if (!match) return next(throwError(
          ERROR.AUTH.WRONG_PASSWORD.message,
          ERROR.AUTH.WRONG_PASSWORD.status
        ));

    const token = jwt.sign({ id: user._id, role: "user" }, process.env.JWT_SECRET);

    sendSuccess(res, { token, user }, ERROR.AUTH.LOGIN_SUCCESS);
  } catch (err) {
    next(err);
  }
};

// user forgot password

exports.forgotPassword = async (req, res, next) => {
  try {
    const { email } = req.body;

    if (!email)
      return next(
        throwError(
          ERROR.AUTH.EMAIL_REQUIRED.message,
          ERROR.AUTH.EMAIL_REQUIRED.status
        )
      );

    const user = await User.findOne({ email });
    if (!user)
      return next(
        throwError(
          ERROR.AUTH.USER_NOT_FOUND.message,
          ERROR.AUTH.USER_NOT_FOUND.status
        )
      );

    const { token, hashedToken } = generateResetToken();

    user.resetPasswordToken = hashedToken;
    user.resetPasswordExpire = Date.now() + 15 * 60 * 1000; // 15 min
    await user.save();

    // 🔔 send token via email (email service here)
    // reset link example:
    // https://yourapp.com/reset-password/${token}

    sendSuccess(res, null, ERROR.AUTH.RESET_LINK_SENT);
  } catch (err) {
    next(err);
  }
};

// reset password user

exports.resetPassword = async (req, res, next) => {
  try {
    const { token } = req.params;
    const { password } = req.body;

    if (!password)
      return next(
        throwError(
          ERROR.AUTH.PASSWORD_REQUIRED.message,
          ERROR.AUTH.PASSWORD_REQUIRED.status
        )
      );

    if (!validatePassword(password))
      return next(
        throwError(
          ERROR.AUTH.INVALID_PASSWORD.message,
          ERROR.AUTH.INVALID_PASSWORD.status
        )
      );

    const hashedToken = crypto
      .createHash("sha256")
      .update(token)
      .digest("hex");

    const user = await User.findOne({
      resetPasswordToken: hashedToken,
      resetPasswordExpire: { $gt: Date.now() },
    });

    if (!user)
      return next(
        throwError(
          ERROR.AUTH.TOKEN_INVALID.message,
          ERROR.AUTH.TOKEN_INVALID.status
        )
      );

    user.password = await bcrypt.hash(password, 10);
    user.resetPasswordToken = undefined;
    user.resetPasswordExpire = undefined;

    await user.save();

    sendSuccess(res, null, ERROR.AUTH.PASSWORD_RESET_SUCCESS);
  } catch (err) {
    next(err);
  }
};

// change password user

exports.changePassword = async (req, res, next) => {
  try {
    const { oldPassword, newPassword } = req.body;
    const userId = req.user.id; // from JWT middleware

    if (!oldPassword || !newPassword)
      return next(
        throwError(
          ERROR.AUTH.PASSWORD_REQUIRED.message,
          ERROR.AUTH.PASSWORD_REQUIRED.status
        )
      );

    if (!validatePassword(newPassword))
      return next(
        throwError(
          ERROR.AUTH.INVALID_PASSWORD.message,
          ERROR.AUTH.INVALID_PASSWORD.status
        )
      );

    const user = await User.findById(userId);
    if (!user)
      return next(
        throwError(
          ERROR.AUTH.USER_NOT_FOUND.message,
          ERROR.AUTH.USER_NOT_FOUND.status
        )
      );

    const match = await bcrypt.compare(oldPassword, user.password);
    if (!match)
      return next(
        throwError(
          ERROR.AUTH.WRONG_OLD_PASSWORD.message,
          ERROR.AUTH.WRONG_OLD_PASSWORD.status
        )
      );

    user.password = await bcrypt.hash(newPassword, 10);
    await user.save();

    sendSuccess(res, null, ERROR.AUTH.PASSWORD_CHANGED);
  } catch (err) {
    next(err);
  }
};

const User = require("../../models/userModel");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const throwError = require("../../utils/throwError");
const { sendSuccess } = require("../../middleware/commonHandler");
const ERROR = require("../../utils/errorMessages");
// User Register
exports.register = async (req, res, next) => {
  try {
    const { name, email, password } = req.body;

    if (!email || !password)
      return next(
        throwError(ERROR.AUTH.EMAIL_PASSWORD_REQUIRED, 400)
    );

    const exist = await User.findOne({ email });
    if (exist) return next(throwError(ERROR.AUTH.USER_ALREADY_EXISTS, 409));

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
    if (!user) return next(throwError(ERROR.AUTH.USER_NOT_FOUND, 404));

    const match = await bcrypt.compare(password, user.password);
    if (!match) return next(throwError(ERROR.AUTH.WRONG_CREDENTIAL, 401));

    const token = jwt.sign({ id: user._id, role: "user" }, process.env.JWT_SECRET);

    sendSuccess(res, { token, user }, ERROR.AUTH.LOGIN_SUCCESS);
  } catch (err) {
    next(err);
  }
};

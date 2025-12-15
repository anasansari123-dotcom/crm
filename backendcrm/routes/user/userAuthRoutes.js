const router = require("express").Router();
const { register, login, resetPassword,forgotPassword,changePassword} = require("../../controllers/user/userAuthController");
const authMiddleware = require("../../middleware/authMiddleware");

router.post("/register", register);
router.post("/login", login);
router.post("/forgotPassword", forgotPassword);
router.post("/resetPassword/:token", resetPassword);
router.post("/changePassword", authMiddleware, changePassword);

module.exports = router;

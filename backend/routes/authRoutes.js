const express = require("express");

const {
  registerUser,
  loginUser,
  verifyOTP,
  refreshToken,
} = require("../controllers/authController");

const router = express.Router();

router.post(
  "/register",
  registerUser
);

router.post(
  "/login",
  loginUser
);

router.post(
  "/verify-otp",
  verifyOTP
);

router.post(
  "/refresh-token",
  refreshToken
);

module.exports = router;
const express = require("express");

const {
  signup,
  verifyOTP,
  login,
} = require("../controllers/authController");

const { rateLimit } = require("express-rate-limit");

const router = express.Router();

const signupLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 5,
});

const otpLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 10,
});

const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 10,
});

router.post("/signup", signupLimiter, signup);

router.post("/verify-otp", otpLimiter, verifyOTP);

router.post("/login", loginLimiter, login);

module.exports = router;
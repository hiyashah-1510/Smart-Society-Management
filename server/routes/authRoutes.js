const express = require("express");

const router = express.Router();

const {
  register,
  login,
  getProfile,
  updateProfile,
  changePassword,
  forgotPassword,
  verifyOtp,
  resetPassword,
} = require("../controllers/authController");

const {
  protect,
} = require("../middleware/authMiddleware");

// Authentication
router.post(
  "/register",
  register
);

router.post(
  "/login",
  login
);

// Forgot Password using OTP
router.post(
  "/forgot-password",
  forgotPassword
);

router.post(
  "/verify-otp",
  verifyOtp
);

router.post(
  "/reset-password",
  resetPassword
);

// Profile Routes
router.get(
  "/profile",
  protect,
  getProfile
);

router.put(
  "/profile",
  protect,
  updateProfile
);

router.put(
  "/change-password",
  protect,
  changePassword
);

// Test Route
router.get(
  "/test",
  (req, res) => {
    res.json({
      success: true,
      message:
        "Auth Route Working",
    });
  }
);

module.exports = router;
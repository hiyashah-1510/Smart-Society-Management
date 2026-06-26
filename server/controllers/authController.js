const User = require("../models/User");
const bcrypt = require("bcryptjs");
const crypto = require("crypto");
const generateToken = require(
  "../utils/generateToken"
);

// Register
exports.register = async (
  req,
  res
) => {
  try {
    const {
      name,
      email,
      password,
      role,
      phone,
      flatNumber,
    } = req.body;

    const userExists =
      await User.findOne({ email });

    if (userExists) {
      return res.status(400).json({
        success: false,
        message:
          "User already exists",
      });
    }

    const hashedPassword =
      await bcrypt.hash(password, 10);

    const user = await User.create({
      name,
      email,
      password: hashedPassword,
      role,
      phone,
      flatNumber,
    });

    res.status(201).json({
      success: true,
      token: generateToken(
        user._id,
        user.role
      ),
      user,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

// Login
exports.login = async (
  req,
  res
) => {
  try {
    const { email, password } =
      req.body;

    const user =
      await User.findOne({ email });

    if (!user) {
      return res.status(400).json({
        success: false,
        message:
          "Invalid Credentials",
      });
    }

    const isMatch =
      await bcrypt.compare(
        password,
        user.password
      );

    if (!isMatch) {
      return res.status(400).json({
        success: false,
        message:
          "Invalid Credentials",
      });
    }

    res.json({
      success: true,
      token: generateToken(
        user._id,
        user.role
      ),
      user,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

// Get Profile
exports.getProfile = async (
  req,
  res
) => {
  res.json(req.user);
};

// Update Profile
exports.updateProfile = async (
  req,
  res
) => {
  try {
    const user =
      await User.findById(
        req.user._id
      );

    user.name =
      req.body.name || user.name;

    user.phone =
      req.body.phone || user.phone;

    user.flatNumber =
      req.body.flatNumber ||
      user.flatNumber;

    await user.save();

    res.json({
      success: true,
      user,
    });
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};

// Change Password
exports.changePassword =
  async (req, res) => {
    try {
      const {
        oldPassword,
        newPassword,
      } = req.body;

      const user =
        await User.findById(
          req.user._id
        );

      const match =
        await bcrypt.compare(
          oldPassword,
          user.password
        );

      if (!match) {
        return res.status(400).json({
          success: false,
          message:
            "Old Password Incorrect",
        });
      }

      user.password =
        await bcrypt.hash(
          newPassword,
          10
        );

      await user.save();

      res.json({
        success: true,
        message:
          "Password Updated",
      });
    } catch (err) {
      res.status(500).json({
        message: err.message,
      });
    }
  };

// Forgot Password - Send OTP
exports.forgotPassword = async (
  req,
  res
) => {
  try {
    const { email } =
      req.body;

    const user =
      await User.findOne({
        email,
      });

    if (!user) {
      return res.status(404).json({
        success: false,
        message:
          "User not found",
      });
    }

    const otp =
      Math.floor(
        100000 +
        Math.random() *
        900000
      ).toString();

    user.otp = otp;

    user.otpExpire =
      Date.now() +
      10 * 60 * 1000;

    await user.save();

    // Temporary for development
    console.log(
      `OTP for ${email}: ${otp}`
    );

    res.status(200).json({
      success: true,
      message:
        "OTP sent successfully",
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message:
        err.message,
    });
  }
};

// Verify OTP
exports.verifyOtp = async (
  req,
  res
) => {
  try {
    const {
      email,
      otp,
    } = req.body;

    const user =
      await User.findOne({
        email,
        otp,
        otpExpire: {
          $gt: Date.now(),
        },
      });

    if (!user) {
      return res.status(400).json({
        success: false,
        message:
          "Invalid or expired OTP",
      });
    }

    res.status(200).json({
      success: true,
      message:
        "OTP verified successfully",
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message:
        err.message,
    });
  }
};

// Reset Password using OTP
exports.resetPassword =
  async (req, res) => {
    try {
      const {
        email,
        otp,
        password,
      } = req.body;

      const user =
        await User.findOne({
          email,
          otp,
          otpExpire: {
            $gt: Date.now(),
          },
        });

      if (!user) {
        return res.status(400).json({
          success: false,
          message:
            "Invalid or expired OTP",
        });
      }

      user.password =
        await bcrypt.hash(
          password,
          10
        );

      user.otp = undefined;
      user.otpExpire =
        undefined;

      await user.save();

      res.status(200).json({
        success: true,
        message:
          "Password reset successful",
      });
    } catch (err) {
      res.status(500).json({
        success: false,
        message:
          err.message,
      });
    }
  };
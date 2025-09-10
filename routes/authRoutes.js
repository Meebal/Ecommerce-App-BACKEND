import express from "express";
import {
  registerUser,
  verifyEmail,
  loginUser,
  requestPasswordReset,
  resetPassword,
  requestPasswordResetOTP,
  resetPasswordWithOTP,
} from "./../controllers/authController.js";

const router = express.Router();

// register
router.post("/register", registerUser);

// verify email
router.get("/verify/:token", verifyEmail);

// login
router.post("/login", loginUser);

// password reset (via link)
router.post("/forgot-password", requestPasswordReset);
router.post("/reset-password/:token", resetPassword);

// password reset (via OTP)
router.post("/forgot-password-otp", requestPasswordResetOTP);
router.post("/reset-password-otp", resetPasswordWithOTP);

export default router;

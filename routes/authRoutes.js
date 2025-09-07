import express from "express";
import {
  registerUser,
  verifyEmail,
  loginUser,
  requestPasswordReset,
  resetPassword,
  requestPasswordResetOTP,
  resetPasswordWithOTP,
} from "../controllers/authController.js";

const router = express.Router();

router.post("/register", registerUser);
router.get("/verify-email/:token", verifyEmail);   // GET method
router.post("/verify-email/:token", verifyEmail);  // POST method
router.post("/login", loginUser);

router.post("/request-reset", requestPasswordReset);
router.post("/reset/:token", resetPassword);

router.post("/request-reset-otp", requestPasswordResetOTP);
router.post("/reset-password-otp", resetPasswordWithOTP);

export default router;


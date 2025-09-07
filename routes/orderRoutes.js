import express from "express";
import {
  placeOrder,
  getUserOrders,
  getAllOrders,
  updateOrderStatus,
} from "../controllers/orderController.js";
import { protect, admin } from "../middlewares/authMiddleware.js";

const router = express.Router();

// User routes
router.post("/", protect, placeOrder);
router.get("/", protect, getUserOrders);

// Admin routes
router.get("/all", protect, admin, getAllOrders);
router.put("/:id", protect, admin, updateOrderStatus);

export default router;

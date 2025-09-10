import express from "express";
import {
  createOrder,
  getOrders,
  getOrderById,
  updateOrderStatus,
} from "./../controllers/orderController.js";

const router = express.Router();

// create new order
router.post("/", createOrder);

// get all orders
router.get("/", getOrders);

// get single order
router.get("/:id", getOrderById);

// update order status
router.put("/:id", updateOrderStatus);

export default router;

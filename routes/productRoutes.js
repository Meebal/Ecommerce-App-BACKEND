import express from "express";
import {
  createProduct,
  getProducts,
  getProductById,
  updateProduct,
  deleteProduct,
} from "./../controllers/productController.js";

const router = express.Router();

// create product
router.post("/", createProduct);

// get all products
router.get("/", getProducts);

// get single product
router.get("/:id", getProductById);

// update product
router.put("/:id", updateProduct);

// delete product
router.delete("/:id", deleteProduct);

export default router;


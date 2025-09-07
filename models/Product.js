import mongoose from "mongoose";

const productSchema = new mongoose.Schema({
  name: { type: String, required: true },
  category: String,
  price: { type: Number, required: true },
  description: String,
  countInStock: { type: Number, default: 0 },
}, { timestamps: true });

export default mongoose.model("Product", productSchema);

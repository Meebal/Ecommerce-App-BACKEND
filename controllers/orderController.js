import Order from "../models/Order.js";
import Product from "../models/Product.js";

//  PLACE ORDER 
export const placeOrder = async (req, res) => {
  try {
    const { products } = req.body; // array: [{ product: productId, quantity }]
    if (!products || products.length === 0) {
      return res.status(400).json({ message: "No products in the order" });
    }

    // Calculate total price
    let totalPrice = 0;
    for (let item of products) {
      const product = await Product.findById(item.product);
      if (!product) return res.status(404).json({ message: `Product not found: ${item.product}` });
      if (product.countInStock < item.quantity) {
        return res.status(400).json({ message: `Not enough stock for ${product.name}` });
      }
      totalPrice += product.price * item.quantity;
      product.countInStock -= item.quantity;
      await product.save();
    }

    const order = new Order({
      user: req.user._id,
      products,
      totalPrice,
      status: "Pending",
    });

    const createdOrder = await order.save();
    res.status(201).json(createdOrder);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

//  GET USER ORDERS
export const getUserOrders = async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user._id }).populate("products.product", "name price");
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

//GET ALL ORDERS (ADMIN ONLY) 
export const getAllOrders = async (req, res) => {
  try {
    const orders = await Order.find().populate("user", "name email").populate("products.product", "name price");
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// UPDATE ORDER STATUS (ADMIN ONLY) 
export const updateOrderStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const order = await Order.findById(req.params.id);
    if (!order) return res.status(404).json({ message: "Order not found" });

    order.status = status || order.status;
    const updatedOrder = await order.save();
    res.json(updatedOrder);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

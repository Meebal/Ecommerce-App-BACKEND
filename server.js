import express from "express";
import dotenv from "dotenv";
import connectDB from "./config/db.js"; // db connection file
import authRoutes from "./routes/authRoutes.js"; // auth routes
import orderRoutes from "./routes/orderRoutes.js"; // order routes
import productRoutes from "./routes/productRoutes.js"; // product routes

dotenv.config(); // load env variables

// initialize app
const app = express();

// connect to database
connectDB();

// middleware to read json data from request body
app.use(express.json());

// routes
app.use("/api/auth", authRoutes);
app.use("/api/orders", orderRoutes);
app.use("/api/products", productRoutes);

// default route
app.get("/", (req, res) => {
  res.send("E-commerce Backend API is running...");
});


const PORT = process.env.PORT || 5000;

// start server
app.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`);
});

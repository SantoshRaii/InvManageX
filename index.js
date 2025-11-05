import express from "express";
import bodyParser from "body-parser";
import cors from "cors";
import dotenv from "dotenv";
import { connectDB } from "./src/config/db.js";
import authRoutes from "./src/routes/auth.routes.js";
import categoryRoutes from "./src/routes/category.routes.js";
import productRoutes from "./src/routes/product.routes.js";
import orderRoutes from "./src/routes/orderRoutes.js"

dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(bodyParser.json());

app.use("/api/auth", authRoutes);
app.use("/api/categories", categoryRoutes);
app.use("/api/products", productRoutes);
app.use("/api/orders",orderRoutes);

// Test route
app.get("/", (req, res) => {
  res.send("Backend is running ✅");
});

// Connect DB and start server
const startServer = async () => {
  try {
    await connectDB();
    app.listen(process.env.PORT || 5000, () =>
      console.log(`Server running on port ${process.env.PORT || 5000}`)
    );
  } catch (error) {
    console.error("Server failed to start", error);
  }
};

startServer();

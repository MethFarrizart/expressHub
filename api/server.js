import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import cors from "cors";
import bodyParser from "body-parser";
import os from "os";
import productRoutes from "./routes/productRoute.js";
import categoryRoutes from "./routes/categoryRoute.js";
import userRoutes from "./routes/userRoute.js";
import authMiddleware from "../middleware/auth.js";
import cookieParser from "cookie-parser";

dotenv.config();
const app = express();
const PORT = 5001;
const allow_site = process.env.ALLOW_SITE.split(",");

// Middleware
app.use(cors({ origin: allow_site, credentials: true }));
app.use(express.json());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(cookieParser());

// log route
app.use((req, res, next) => {
  console.log(`[${req.method}] ${req.originalUrl}`);
  next();
});

// MongoDB connection
mongoose
  .connect(process.env.MONGODB_URI)
  .then(() => console.log("✅ MongoDB connected"))
  .catch((err) => console.error("❌ Error connecting to MongoDB:", err));

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Server is running on http://localhost:${PORT}`);
});

// Get network IP (optional)
const { networkInterfaces } = os;
const nets = networkInterfaces();
function network() {
  for (const [name, address] of Object.entries(nets)) {
    for (const net of address) {
      if (net.family === "IPv4" && !net.internal) {
        return net.address;
      }
    }
  }
}

// Routes
app.use("/api/product", authMiddleware, productRoutes);
app.use("/api/category", authMiddleware, categoryRoutes);
app.use("/api/user", userRoutes);

export default app;

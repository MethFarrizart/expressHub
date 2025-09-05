import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import cors from "cors";
import bodyParser from "body-parser";
import productRoutes from "./routes/productRoute.js";
import categoryRoutes from "./routes/categoryRoute.js";

const app = express();
const PORT = 5000;
const allow_site = process.env.ALLOW_SITE.split(",");

dotenv.config();

// Middleware
app.use(cors({ origin: allow_site }));
app.use(express.json());
app.use(bodyParser.json());

// Parse URL-encoded bodies
app.use(bodyParser.urlencoded({ extended: true }));

mongoose
  .connect(process.env.MONGODB_URI)
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.error("Error connecting to MongoDB:", err));

// start server
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

// use route
app.use("/api", productRoutes);
app.use("/api", categoryRoutes);

export default app;

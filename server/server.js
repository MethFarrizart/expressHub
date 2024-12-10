// const express = require("express");
import express from "express";
import { mongoose } from "mongoose";
import dotenv from "dotenv";
import corsfrom from "cors";
const PORT = process.env.PORT || 5000;

dotenv.config();

const app = express();

// mongoose
//   .connect(process.env.MONGODB_URI, {
//     useNewUrlParser: true,
//     useUnifiedTopology: true,
//   })
//   .then(() => console.log("MongoDB connected"))
//   .catch((err) => console.error("Error connecting to MongoDB:", err));

app.listen(PORT, "0.0.0.0", () => {});

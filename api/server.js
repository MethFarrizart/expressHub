import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import cors from "cors";
import productRoutes from "./routes/productRoute.js";
import categoryRoutes from "./routes/categoryRoute.js";

const app = express();
const PORT = 8080;

dotenv.config();

// Middleware
app.use(cors());
app.use(express.json());
// app.use(
//   cors({
//     origin: "http://localhost:3000", // Allow requests from your frontend origin
//     methods: ["GET", "POST", "PUT", "DELETE"], // Specify allowed HTTP methods
//     credentials: true, // Allow cookies and authentication
//   })
// );

// const uri =
//   "mongodb+srv://farrizartmeth:XD8w1bBiIviLCoJo@cluster0.0wjda.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0";
// const clientOptions = {
//   serverApi: { version: "1", strict: true, deprecationErrors: true },
// };
// async function run() {
//   try {
//     // Create a Mongoose client with a MongoClientOptions object to set the Stable API version
//     await mongoose.connect(uri, {
//       useNewUrlParser: true,
//       useUnifiedTopology: true,
//       serverSelectionTimeoutMS: 5000, // Wait 5 seconds before throwing an error
//     });
//     await mongoose.connection.db.admin().command({ ping: 1 });
//     console.log(
//       "Pinged your deployment. You successfully connected to MongoDB!"
//     );
//   } finally {
//     // Ensures that the client will close when you finish/error
//     await mongoose.disconnect();
//   }
// }
// run().catch(console.dir);

mongoose
  .connect(process.env.MONGODB_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.error("Error connecting to MongoDB:", err));

// start server

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

// use route
app.use("/api/", productRoutes);
app.use("/api", categoryRoutes);

// export default app;

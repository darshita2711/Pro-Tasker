// Import required packages
import express from "express";
import cors from "cors";
import dotenv from "dotenv";

// import authRoutes from "./routes/authRoutes.js";
import authRoutes from "./routes/authRoutes.js";


// Import database connection
import connectDB from "./config/db.js";
// Load environment variables
dotenv.config();


// Create Express application
const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Authentication routes
app.use("/api/auth", authRoutes);
// Test route
app.get("/", (req, res) => {
  res.send("Welcome to Pro-Tasker API!");
});

// Authentication routes
app.use("/api/auth", authRoutes);

// Start server after connecting to database
const startServer = async () => {
  // Connect to MongoDB first
  await connectDB();

  // Start Express server
  const PORT = process.env.PORT || 5000;

  app.listen(PORT, () => {
    console.log(`Pro-Tasker server running on port ${PORT}`);
  });
};

// Start the server
startServer();
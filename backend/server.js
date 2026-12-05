// Import required packages
import express from "express";
import cors from "cors";
import dotenv from "dotenv";

// import authRoutes from "./routes/authRoutes.js";
import authRoutes from "./routes/authRoutes.js";
// import projectRoutes from "./routes/projectRoutes.js";
import projectRoutes from "./routes/projectRoutes.js";

import taskRoutes from "./routes/taskRoutes.js";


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
// Project routes
app.use("/api/projects", projectRoutes);

// Task routes
app.use("/api/tasks", taskRoutes);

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

// Temporary route to test centralized error handling
app.get("/test-error", (req, res, next) => {
  const error = new Error("This is a test server error");
  error.statusCode = 500;

  next(error);
});

// Handle requests to routes that do not exist
app.use((req, res) => {
  res.status(404).json({
    message: "API route not found",
  });
});

// Centralized error-handling middleware
app.use((err, req, res, next) => {
  console.error("Server Error:", err);

  res.status(err.statusCode || 500).json({
    message: err.message || "Internal Server Error",
  });
});
// Start the server
startServer();
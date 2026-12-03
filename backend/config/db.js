// Import mongoose
import mongoose from "mongoose";

// Function to connect to MongoDB
const connectDB = async () => {
  try {
    // Connect using the connection string from .env
    await mongoose.connect(process.env.MONGO_URI);

    console.log("MongoDB connected successfully!");
  } catch (error) {
    console.error("MongoDB connection failed:", error.message);

    // Stop the application if database connection fails
    process.exit(1);
  }
};

// Export the function
export default connectDB;
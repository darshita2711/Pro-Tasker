// this file is responsible for handling user registration and authentication logic
// Import User model
import User from "../models/User.js";

// Register a new user
export const registerUser = async (req, res) => {
  try {
    // Get registration information from request body
    const { name, email, password } = req.body;

    // Check whether all fields are provided
    if (!name || !email || !password) {
      return res.status(400).json({
        message: "Please provide name, email, and password",
      });
    }

    // Check minimum password length
    if (password.length < 6) {
      return res.status(400).json({
        message: "Password must be at least 6 characters",
      });
    }

    // Check whether the email already exists
    const existingUser = await User.findOne({ email });

    if (existingUser) {
      return res.status(409).json({
        message: "Email is already registered",
      });
    }

    // Create a new user
    // The User model hashes the password before saving
    const user = await User.create({
      name,
      email,
      password,
    });

    // Send successful response
    return res.status(201).json({
      message: "User registered successfully",
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
      },
    });
  } catch (error) {
    console.error("Registration error:", error);

    return res.status(500).json({
      message: "Server error during registration",
    });
  }
};
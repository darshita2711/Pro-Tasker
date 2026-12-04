// this file is responsible for defining the routes related to user authentication, such as registration and login
// Import express
import express from "express";

// Import registration controller
import { registerUser, loginUser,getMe } from "../controllers/authController.js";

import { protect } from "../middleware/auth.js";

// Create router
const router = express.Router();

// Registration endpoint
router.post("/register", registerUser);

// Login endpoint
router.post("/login", loginUser);

// Get current user endpoint
router.get("/me", protect, getMe);

// Export router
export default router;
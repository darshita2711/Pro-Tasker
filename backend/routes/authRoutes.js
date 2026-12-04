// this file is responsible for defining the routes related to user authentication, such as registration and login
// Import express
import express from "express";

// Import registration controller
import { registerUser, loginUser } from "../controllers/authController.js";

// Create router
const router = express.Router();

// Registration endpoint
router.post("/register", registerUser);

// Login endpoint
router.post("/login", loginUser);

// Export router
export default router;
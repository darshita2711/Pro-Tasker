// this file is responsible for defining the routes related to user authentication, such as registration and login
// Import express
import express from "express";

// Import registration controller
import { registerUser } from "../controllers/authController.js";

// Create router
const router = express.Router();

// Registration endpoint
router.post("/register", registerUser);

// Export router
export default router;
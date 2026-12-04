import express from "express";
import { createProject,getProjects } from "../controllers/projectController.js";
import { protect } from "../middleware/auth.js";

const router = express.Router();

// All project routes require authentication
router.post("/", protect, createProject);

// Get all projects for the logged-in user
router.get("/", protect, getProjects);

export default router;
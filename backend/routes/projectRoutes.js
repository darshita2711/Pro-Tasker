import express from "express";
import { createProject,getProjects,getProjectById} from "../controllers/projectController.js";
import { protect } from "../middleware/auth.js";

const router = express.Router();

// All project routes require authentication
router.post("/", protect, createProject);

// Get all projects for the logged-in user
router.get("/", protect, getProjects);

// Get one project by ID
router.get("/:id", protect, getProjectById);

export default router;
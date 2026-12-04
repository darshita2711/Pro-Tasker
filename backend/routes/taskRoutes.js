import express from "express";
import { createTask } from "../controllers/taskController.js";
import { protect } from "../middleware/auth.js";

const router = express.Router();

// Create a task inside a specific project
router.post("/:projectId", protect, createTask);

export default router;
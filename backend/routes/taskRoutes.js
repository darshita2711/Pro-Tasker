import express from "express";
import { createTask,getTasks,getTaskById} from "../controllers/taskController.js";
import { protect } from "../middleware/auth.js";

const router = express.Router();

// Create a task inside a specific project
router.post("/:projectId", protect, createTask);

// Get all tasks for a specific project
router.get("/:projectId", protect, getTasks);

// Get one task by ID
router.get("/:projectId/:taskId", protect, getTaskById);

export default router;
import express from "express";
import { createTask,getTasks,getTaskById,updateTask,deleteTask} from "../controllers/taskController.js";
import { protect } from "../middleware/auth.js";

const router = express.Router();

// Create a task inside a specific project
router.post("/:projectId", protect, createTask);

// Get all tasks for a specific project
router.get("/:projectId", protect, getTasks);

// Get one task by ID
router.get("/:projectId/:taskId", protect, getTaskById);

// Update a task by ID
router.put("/:projectId/:taskId", protect, updateTask);

// Delete a task by ID
router.delete("/:projectId/:taskId", protect, deleteTask);

export default router;
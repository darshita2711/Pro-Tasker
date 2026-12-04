// Import mongoose
import mongoose from "mongoose";

// Create Task schema
const taskSchema = new mongoose.Schema(
  {
    // Task title
    title: {
      type: String,
      required: true,
      trim: true,
    },

    // Task description
    description: {
      type: String,
      trim: true,
      default: "",
    },

    // Task status
    status: {
      type: String,
      enum: ["To Do", "In Progress", "Done"],
      default: "To Do",
    },

    // Task priority
    priority: {
      type: String,
      enum: ["Low", "Medium", "High"],
      default: "Medium",
    },

    // Project to which this task belongs
    project: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Project",
      required: true,
    },

    // User who created the task
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    // Optional task deadline
    dueDate: {
      type: Date,
      default: null,
    },
  },
  {
    // Automatically create createdAt and updatedAt
    timestamps: true,
  }
);

// Create Task model
const Task = mongoose.model("Task", taskSchema);

// Export Task model
export default Task;
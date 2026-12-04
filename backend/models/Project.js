// Import mongoose
import mongoose from "mongoose";

// Create Project schema
const projectSchema = new mongoose.Schema(
  {
    // Project name
    name: {
      type: String,
      required: true,
      trim: true,
    },

    // Project description
    description: {
      type: String,
      trim: true,
      default: "",
    },

    // User who owns this project
    owner: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
  },
  {
    // Automatically create createdAt and updatedAt
    timestamps: true,
  }
);

// Create Project model
const Project = mongoose.model("Project", projectSchema);

// Export Project model
export default Project;
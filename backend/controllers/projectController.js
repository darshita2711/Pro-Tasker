import Project from "../models/Project.js";
import Task from "../models/Task.js";

// Create a new project
export const createProject = async (req, res) => {
  try {
    const { name, description } = req.body;

    // Check whether the project name is provided
    if (!name) {
      return res.status(400).json({
        message: "Project name is required",
      });
    }

    // Create project for the logged-in user
    const project = await Project.create({
      name,
      description,
      owner: req.user._id,
    });

    return res.status(201).json({
      message: "Project created successfully",
      project,
    });
  } catch (error) {
    console.error("Create project error:", error);

    return res.status(500).json({
      message: "Server error while creating project",
    });
  }
};


// Get all projects for the logged-in user
export const getProjects = async (req, res) => {
  try {
    const projects = await Project.find({
      owner: req.user._id,
    }).sort({ createdAt: -1 });

    return res.status(200).json({
      count: projects.length,
      projects,
    });
  } catch (error) {
    console.error("Get projects error:", error);

    return res.status(500).json({
      message: "Server error while fetching projects",
    });
  }
};


// Get one project by ID
export const getProjectById = async (req, res) => {
  try {
    const project = await Project.findOne({
      _id: req.params.id,
      owner: req.user._id,
    });

    if (!project) {
      return res.status(404).json({
        message: "Project not found",
      });
    }

    return res.status(200).json({
      project,
    });
  } catch (error) {
    console.error("Get project error:", error);

    // Handle an invalid MongoDB ID
    if (error.name === "CastError") {
      return res.status(400).json({
        message: "Invalid project ID",
      });
    }

    return res.status(500).json({
      message: "Server error while fetching project",
    });
  }
};
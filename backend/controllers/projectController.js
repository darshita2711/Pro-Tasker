import Project from "../models/Project.js";
import Task from "../models/Task.js";

// Create a new project
export const createProject = async (req, res,next) => {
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
    next(error);
    // return res.status(500).json({
    //   message: "Server error while creating project",
    // });
  }
};


// Get all projects for the logged-in user
export const getProjects = async (req, res,next) => {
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
    next(error);
  }
};

// Get one project by ID
export const getProjectById = async (req, res,next) => {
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
    // Handle an invalid MongoDB ID
    if (error.name === "CastError") {
      return res.status(400).json({
        message: "Invalid project ID",
      });
    }
    console.error("Get project error:", error);
    next(error);
    // return res.status(500).json({
    //   message: "Server error while fetching project",
    // });
  }
};


// Update an existing project
export const updateProject = async (req, res,next) => {
  try {
    const { name, description } = req.body;
    
    // Find the project by ID and ensure it belongs to the logged-in user
    const project = await Project.findOne({
      _id: req.params.id,
      owner: req.user._id,
    });
    // Check if the project exists
    if (!project) {
      return res.status(404).json({
        message: "Project not found",
      });
    }

    // Update only the fields provided
    if (name !== undefined) {
      if (!name.trim()) {
        return res.status(400).json({
          message: "Project name cannot be empty",
        });
      }

      project.name = name;
    }
    // Update description if provided
    if (description !== undefined) {
      project.description = description;
    }

    // Save the updated project
    const updatedProject = await project.save();

    return res.status(200).json({
      message: "Project updated successfully",
      project: updatedProject,
    });
  } catch (error) {
  
    // Handle an invalid MongoDB ID
    if (error.name === "CastError") {
      return res.status(400).json({
        message: "Invalid project ID",
      });
    }
    console.error("Update project error:", error);
    // Handle validation errors
    if (error.name === "ValidationError") {
      return res.status(400).json({
        message: error.message,
      });
    }
    next(error);
    // return res.status(500).json({
    //   message: "Server error while updating project",
    // });
  }
};



// Delete a project
export const deleteProject = async (req, res,next) => {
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

    // Delete all tasks belonging to this project
    await Task.deleteMany({
      project: project._id,
    });

    // Delete the project
    await project.deleteOne();

    return res.status(200).json({
      message: "Project and its tasks deleted successfully",
    });
  } catch (error) {
    // console.error("Delete project error:", error);

    if (error.name === "CastError") {
      return res.status(400).json({
        message: "Invalid project ID",
      });
    }
    console.error("Delete project error:", error);
    next(error);
    // return res.status(500).json({
    //   message: "Server error while deleting project",
    // });
  }
};

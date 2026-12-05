import Task from "../models/Task.js";
import Project from "../models/Project.js";

export const createTask = async (req, res,next) => {
    try {
        const { title, description, priority, dueDate } = req.body;

        const { projectId } = req.params

        // Check required task title
        if (!title || !title.trim()) {
            return res.status(400).json({
                message: "Task title is required",
            });
        }
        // if dueDate is provided, check if it's a valid date or duedate is null then it's valid and give current date as default
         if (dueDate && isNaN(Date.parse(dueDate))) {
            return res.status(400).json({
                message: "Please provide a valid due date",
            });
        }
        // Check that the project exists and belongs to this user
        const project = await Project.findOne({
            _id: projectId,
            owner: req.user._id,
        });

        if (!project) {
            return res.status(404).json({
                message: "Project not found",
            });
        }

        // Create task inside the project
        const task = await Task.create({
            title,
            description,
            priority,
            dueDate: dueDate || null,
            project: project._id,
            createdBy: req.user._id,
        });

        return res.status(201).json({
            message: "Task created successfully",
            task,
        });
    } catch (error) {
        console.error("Create task error:", error);

        if (error.name === "CastError") {
            return res.status(400).json({
                message: "Invalid project ID or task data",
            });
        }

        if (error.name === "ValidationError") {
            return res.status(400).json({
                message: error.message,
            });
        }
        console.error("Create task error:", error.message);
        next(error);
        // return res.status(500).json({
        //     message: "Server error while creating task",
        // });
    }
};

// get all tasks for a specific project so need projectId in params
export const getTasks = async (req, res) => {
    try {
        const { projectId } = req.params;

        // Verify that the project belongs to the logged-in user
        const project = await Project.findOne({
            _id: projectId,
            owner: req.user._id,
        });

        if (!project) {
            return res.status(404).json({
                message: "Project not found",
            });
        }

        // Find all tasks inside this project
        const tasks = await Task.find({
            project: project._id,
            createdBy: req.user._id,
        }).sort({ createdAt: -1 });

        return res.status(200).json({
            count: tasks.length,
            tasks,
        });
    } catch (error) {
        console.error("Get tasks error:", error);

        if (error.name === "CastError") {
            return res.status(400).json({
                message: "Invalid project ID",
            });
        }

        return res.status(500).json({
            message: "Server error while fetching tasks",
        });
    }
};



// Get one task by ID
export const getTaskById = async (req, res) => {
    try {
        const { projectId, taskId } = req.params;

        // Verify project ownership
        const project = await Project.findOne({
            _id: projectId,
            owner: req.user._id,
        });

        if (!project) {
            return res.status(404).json({
                message: "Project not found",
            });
        }

        // Find the task inside the selected project
        const task = await Task.findOne({
            _id: taskId,
            project: project._id,
            createdBy: req.user._id,
        });

        if (!task) {
            return res.status(404).json({
                message: "Task not found",
            });
        }

        return res.status(200).json({
            task,
        });
    } catch (error) {
        console.error("Get task error:", error);

        if (error.name === "CastError") {
            return res.status(400).json({
                message: "Invalid project ID or task ID",
            });
        }

        return res.status(500).json({
            message: "Server error while fetching task",
        });
    }
};



// Update an existing task
export const updateTask = async (req, res) => {
    try {
        const { projectId, taskId } = req.params;

        const {
            title,
            description,
            status,
            priority,
            dueDate,
        } = req.body;

        // Verify project ownership
        const project = await Project.findOne({
            _id: projectId,
            owner: req.user._id,
        });

        if (!project) {
            return res.status(404).json({
                message: "Project not found",
            });
        }

         if (dueDate && isNaN(Date.parse(dueDate))) {
            return res.status(400).json({
                message: "Please provide a valid due date",
            });
        }
        // Find task inside the selected project
        const task = await Task.findOne({
            _id: taskId,
            project: project._id,
            createdBy: req.user._id,
        });

        if (!task) {
            return res.status(404).json({
                message: "Task not found",
            });
        }

        // Update only the fields provided
        if (title !== undefined) {
            if (!title.trim()) {
                return res.status(400).json({
                    message: "Task title cannot be empty",
                });
            }

            task.title = title;
        }

        if (description !== undefined) {
            task.description = description;
        }

        if (status !== undefined) {
            task.status = status;
        }

        if (priority !== undefined) {
            task.priority = priority;
        }

        if (dueDate !== undefined) {
            task.dueDate = dueDate || null;
        }

        const updatedTask = await task.save();

        return res.status(200).json({
            message: "Task updated successfully",
            task: updatedTask,
        });
    } catch (error) {
        console.error("Update task error:", error);

        if (error.name === "CastError") {
            return res.status(400).json({
                message: "Invalid project ID or task ID",
            });
        }

        if (error.name === "ValidationError") {
            return res.status(400).json({
                message: error.message,
            });
        }

        return res.status(500).json({
            message: "Server error while updating task",
        });
    }
};


// Delete a task
export const deleteTask = async (req, res) => {
    try {
        const { projectId, taskId } = req.params;

        // Verify project ownership
        const project = await Project.findOne({
            _id: projectId,
            owner: req.user._id,
        });

        if (!project) {
            return res.status(404).json({
                message: "Project not found",
            });
        }

        // Find task inside the selected project
        const task = await Task.findOne({
            _id: taskId,
            project: project._id,
            createdBy: req.user._id,
        });

        if (!task) {
            return res.status(404).json({
                message: "Task not found",
            });
        }

        // Delete the task
        await task.deleteOne();

        return res.status(200).json({
            message: "Task deleted successfully",
        });
    } catch (error) {
        console.error("Delete task error:", error);

        if (error.name === "CastError") {
            return res.status(400).json({
                message: "Invalid project ID or task ID",
            });
        }

        return res.status(500).json({
            message: "Server error while deleting task",
        });
    }
};


const Task = require("../models/Task");

// GET all tasks
exports.getTasks = async (req, res) => {
    try {
        const tasks = await Task.find({
            user: req.user.id
        }).sort({ createdAt: -1 });

        res.status(200).json(tasks);

    } catch (error) {
        res.status(500).json({
            message: "Unable to retrieve tasks."
        });
    }
};

// POST create task
exports.createTask = async (req, res) => {
    try {
        const { title, description, dueDate } = req.body;

        if (!title || !title.trim()) {
            return res.status(400).json({
                message: "Task title is required."
            });
        }

        if (title.trim().length > 100) {
            return res.status(400).json({
                message: "Title cannot exceed 100 characters."
            });
        }

        if (description && description.length > 1000) {
            return res.status(400).json({
                message: "Description cannot exceed 1000 characters."
            });
        }

        if (dueDate && isNaN(Date.parse(dueDate))) {
            return res.status(400).json({
                message: "Invalid due date."
            });
        }

        const task = await Task.create({
            title: title.trim(),
            description: description || "",
            dueDate: dueDate || null,
            user: req.user.id
        });

        res.status(201).json(task);

    } catch (error) {
        res.status(500).json({
            message: "Unable to create task."
        });
    }
};

// PUT update task
exports.updateTask = async (req, res) => {
    try {
        const { title, description, dueDate, isCompleted } = req.body;

        const task = await Task.findOne({
            _id: req.params.id,
            user: req.user.id
        });

        if (!task) {
            return res.status(404).json({
                message: "Task not found."
            });
        }

        if (title !== undefined) {
            if (!title.trim() || title.trim().length > 100) {
                return res.status(400).json({
                    message: "Title must contain 1–100 characters."
                });
            }

            task.title = title.trim();
        }

        if (description !== undefined) {
            if (typeof description !== "string" ||
                description.length > 1000) {
                return res.status(400).json({
                    message: "Invalid description."
                });
            }

            task.description = description;
        }

        if (dueDate !== undefined) {
            if (dueDate && isNaN(Date.parse(dueDate))) {
                return res.status(400).json({
                    message: "Invalid due date."
                });
            }

            task.dueDate = dueDate || null;
        }

        if (isCompleted !== undefined) {
            if (typeof isCompleted !== "boolean") {
                return res.status(400).json({
                    message: "Invalid completion status."
                });
            }

            task.isCompleted = isCompleted;
        }

        const updatedTask = await task.save();

        res.status(200).json(updatedTask);

    } catch (error) {
        res.status(500).json({
            message: "Unable to update task."
        });
    }
};

// DELETE task
exports.deleteTask = async (req, res) => {
    try {
        const task = await Task.findOne({
            _id: req.params.id,
            user: req.user.id
        });

        if (!task) {
            return res.status(404).json({
                message: "Task not found."
            });
        }

        await task.deleteOne();

        res.status(200).json({
            message: "Task deleted successfully."
        });

    } catch (error) {
        res.status(500).json({
            message: "Unable to delete task."
        });
    }
};

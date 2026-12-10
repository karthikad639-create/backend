import express from "express";
import mongoose from "mongoose";
import Task from "../model/Task.js";

const router = express.Router();

const validStatuses = ["Pending", "In Progress", "Completed"];
const validPriorities = ["Low", "Medium", "High"];

router.post("/", async (req, res) => {
    try {
        const { title, description, status = "Pending", priority = "Medium" } = req.body;

        if (!title) {
            return res.status(400).json({ message: "Title is required" });
        }
        if (!validStatuses.includes(status)) {
            return res.status(400).json({ message: "Invalid status" });
        }
        if (!validPriorities.includes(priority)) {
            return res.status(400).json({ message: "Invalid priority" });
        }

        const task = await Task.create({ title, description, status, priority });
        return res.status(201).json(task);
    } catch (error) {
        return res.status(500).json({ message: "Failed to create task" });
    }
});

router.get("/", async (req, res) => {
    try {
        const query = {};
        if (req.query.status) {
            query.status = req.query.status;
        }

        const tasks = await Task.find(query);
        return res.status(200).json(tasks);
    } catch (error) {
        return res.status(500).json({ message: "Failed to fetch tasks" });
    }
});

router.get("/:id", async (req, res) => {
    try {
        if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
            return res.status(400).json({ message: "Invalid task ID" });
        }

        const task = await Task.findById(req.params.id);
        if (!task) {
            return res.status(404).json({ message: "Task not found" });
        }

        return res.status(200).json(task);
    } catch (error) {
        return res.status(500).json({ message: "Failed to fetch task" });
    }
});

router.put("/:id", async (req, res) => {
    try {
        if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
            return res.status(400).json({ message: "Invalid task ID" });
        }

        const allowedFields = ["title", "description", "status", "priority"];
        const updates = {};

        for (const field of allowedFields) {
            if (req.body[field] !== undefined) {
                updates[field] = req.body[field];
            }
        }

        if (Object.keys(updates).length === 0) {
            return res.status(400).json({ message: "No valid fields provided" });
        }
        if (updates.status !== undefined && !validStatuses.includes(updates.status)) {
            return res.status(400).json({ message: "Invalid status" });
        }
        if (updates.priority !== undefined && !validPriorities.includes(updates.priority)) {
            return res.status(400).json({ message: "Invalid priority" });
        }

        const task = await Task.findByIdAndUpdate(
            req.params.id,
            updates,
            { returnDocument: "after", runValidators: true }
        );

        if (!task) {
            return res.status(404).json({ message: "Task not found" });
        }

        return res.status(200).json(task);
    } catch (error) {
        return res.status(500).json({ message: "Failed to update task" });
    }
});

router.delete("/:id", async (req, res) => {
    try {
        if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
            return res.status(400).json({ message: "Invalid task ID" });
        }

        const task = await Task.findByIdAndDelete(req.params.id);
        if (!task) {
            return res.status(404).json({ message: "Task not found" });
        }

        return res.status(200).json({ message: "Task deleted successfully" });
    } catch (error) {
        return res.status(500).json({ message: "Failed to delete task" });
    }
});

export default router;

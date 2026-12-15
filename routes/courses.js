
const express = require("express");
const router = express.Router();

const Course = require("../models/Course");

// CREATE - Add new course
router.post("/", async (req, res) => {
    try {
        const course = await Course.create(req.body);

        res.status(201).json(course);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});


// READ - Get all courses
router.get("/", async (req, res) => {
    try {
        const courses = await Course.find();

        res.status(200).json(courses);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});


// READ - Get course by ID
router.get("/:id", async (req, res) => {
    try {
        const course = await Course.findById(req.params.id);

        if (!course) {
            return res.status(404).json({
                message: "Course not found"
            });
        }

        res.status(200).json(course);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});


// UPDATE - Update course
router.put("/:id", async (req, res) => {
    try {
        const result = await Course.updateOne(
            { _id: req.params.id },
            { $set: req.body },
            { runValidators: true }
        );

        if (result.matchedCount === 0) {
            return res.status(404).json({
                message: "Course not found"
            });
        }

        res.status(200).json({
            message: "Course updated successfully"
        });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});


// DELETE - Delete course
router.delete("/:id", async (req, res) => {
    try {
        const result = await Course.deleteOne({
            _id: req.params.id
        });

        if (result.deletedCount === 0) {
            return res.status(404).json({
                message: "Course not found"
            });
        }

        res.status(200).json({
            message: "Course deleted successfully"
        });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});


module.exports = router;

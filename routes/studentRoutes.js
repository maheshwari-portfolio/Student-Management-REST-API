const express = require("express");
const db = require("../config/db");

const router = express.Router();

// Get all students
router.get("/", (req, res) => {
    db.query("SELECT * FROM students", (err, results) => {
        if (err) {
            return res.status(500).json(err);
        }
        res.json(results);
    });
});

// Get student by ID
router.get("/:id", (req, res) => {
    db.query(
        "SELECT * FROM students WHERE id = ?",
        [req.params.id],
        (err, results) => {
            if (err) {
                return res.status(500).json(err);
            }
            res.json(results);
        }
    );
});

// Add student
router.post("/", (req, res) => {
    const { name, age, email, course } = req.body;

    db.query(
        "INSERT INTO students (name, age, email, course) VALUES (?, ?, ?, ?)",
        [name, age, email, course],
        (err, result) => {
            if (err) {
                return res.status(500).json(err);
            }
            res.status(201).json({
                message: "Student added successfully",
                studentId: result.insertId
            });
        }
    );
});

// Update student
router.put("/:id", (req, res) => {
    const { name, age, email, course } = req.body;

    db.query(
        "UPDATE students SET name = ?, age = ?, email = ?, course = ? WHERE id = ?",
        [name, age, email, course, req.params.id],
        (err, result) => {
            if (err) {
                return res.status(500).json(err);
            }
            res.json({ message: "Student updated successfully" });
        }
    );
});

// Delete student
router.delete("/:id", (req, res) => {
    db.query(
        "DELETE FROM students WHERE id = ?",
        [req.params.id],
        (err, result) => {
            if (err) {
                return res.status(500).json(err);
            }
            res.json({ message: "Student deleted successfully" });
        }
    );
});

module.exports = router;

const express = require("express");
const Student = require("../models/Student");

const router = express.Router();

function validateStudent(body) {
  const { name, phone, course, roomNumber, totalFees, paidFees } = body;

  if (![name, phone, course, roomNumber].every(
    value => String(value || "").trim()
  )) {
    return "Please fill all fields.";
  }

  if (
    totalFees === "" ||
    paidFees === "" ||
    !Number.isFinite(Number(totalFees)) ||
    !Number.isFinite(Number(paidFees))
  ) {
    return "Enter valid fee amounts.";
  }

  if (Number(totalFees) < 0 || Number(paidFees) < 0) {
    return "Fees cannot be negative.";
  }

  if (Number(paidFees) > Number(totalFees)) {
    return "Paid fees cannot exceed total fees.";
  }

  return null;
}

// Get all students
router.get("/", async (req, res) => {
  try {
    const students = await Student.find().sort({ createdAt: -1 });
    res.json(students);
  } catch (error) {
    res.status(500).json({ message: "Unable to fetch students." });
  }
});

// Add student
router.post("/", async (req, res) => {
  try {
    const error = validateStudent(req.body);
    if (error) return res.status(400).json({ message: error });

    const student = await Student.create({
      ...req.body,
      totalFees: Number(req.body.totalFees),
      paidFees: Number(req.body.paidFees)
    });

    res.status(201).json(student);
  } catch (error) {
    res.status(500).json({ message: "Unable to add student." });
  }
});

// Update student
router.put("/:id", async (req, res) => {
  try {
    const error = validateStudent(req.body);
    if (error) return res.status(400).json({ message: error });

    const student = await Student.findByIdAndUpdate(
      req.params.id,
      {
        ...req.body,
        totalFees: Number(req.body.totalFees),
        paidFees: Number(req.body.paidFees)
      },
      { new: true, runValidators: true }
    );

    if (!student) {
      return res.status(404).json({ message: "Student not found." });
    }

    res.json(student);
  } catch (error) {
    if (error.name === "CastError") {
      return res.status(400).json({ message: "Invalid student ID." });
    }

    res.status(500).json({ message: "Unable to update student." });
  }
});

// Delete student
router.delete("/:id", async (req, res) => {
  try {
    const student = await Student.findByIdAndDelete(req.params.id);

    if (!student) {
      return res.status(404).json({ message: "Student not found." });
    }

    res.json({ message: "Student deleted successfully." });
  } catch (error) {
    if (error.name === "CastError") {
      return res.status(400).json({ message: "Invalid student ID." });
    }

    res.status(500).json({ message: "Unable to delete student." });
  }
});

module.exports = router;

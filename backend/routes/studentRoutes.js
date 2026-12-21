
const express = require("express");
const Student = require("../models/Student");

const router = express.Router();

function validateStudent(body) {
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return "Please provide student details.";
  }

  const { name, phone, course, roomNumber, totalFees, paidFees } = body;

  const requiredFields = [
    [name, "Student name"],
    [phone, "Phone number"],
    [course, "Course"],
    [roomNumber, "Room number"]
  ];

  for (const [value, label] of requiredFields) {
    if (!String(value || "").trim()) {
      return `${label} is required.`;
    }
  }

  if (!/^[6-9]\d{9}$/.test(String(phone).trim())) {
    return "Enter a valid 10-digit Indian mobile number starting with 6, 7, 8, or 9.";
  }

  const totalFeesInput = String(totalFees ?? "").trim();
  const paidFeesInput = String(paidFees ?? "").trim();
  if (
    !totalFeesInput ||
    !paidFeesInput ||
    !Number.isFinite(Number(totalFeesInput)) ||
    !Number.isFinite(Number(paidFeesInput))
  ) {
    return "Enter valid total and paid fee amounts.";
  }

  if (Number(totalFeesInput) < 0 || Number(paidFeesInput) < 0) {
    return "Fees cannot be negative.";
  }

  if (Number(paidFeesInput) > Number(totalFeesInput)) {
    return "Paid fees cannot exceed total fees.";
  }

  return null;
}

function handleMongooseValidationError(error, res) {
  if (error.name !== "ValidationError") return false;

  const messages = Object.values(error.errors)
    .map(validationError => validationError.message);
  res.status(400).json({
    message: messages.length
      ? messages.join(" ")
      : "Please check the student details."
  });
  return true;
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
      name: String(req.body.name).trim(),
      phone: String(req.body.phone).trim(),
      course: String(req.body.course).trim(),
      roomNumber: String(req.body.roomNumber).trim(),
      totalFees: Number(String(req.body.totalFees).trim()),
      paidFees: Number(String(req.body.paidFees).trim())
    });

    res.status(201).json(student);
  } catch (error) {
    if (handleMongooseValidationError(error, res)) return;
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
        name: String(req.body.name).trim(),
        phone: String(req.body.phone).trim(),
        course: String(req.body.course).trim(),
        roomNumber: String(req.body.roomNumber).trim(),
        totalFees: Number(String(req.body.totalFees).trim()),
        paidFees: Number(String(req.body.paidFees).trim())
      },
      { new: true, runValidators: true }
    );

    if (!student) {
      return res.status(404).json({ message: "Student not found." });
    }

    res.json(student);
  } catch (error) {
    if (handleMongooseValidationError(error, res)) return;
    if (error.name === "CastError") {
      return res.status(400).json({
        message: error.path === "_id"
          ? "Invalid student ID."
          : `Invalid value for ${error.path}.`
      });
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

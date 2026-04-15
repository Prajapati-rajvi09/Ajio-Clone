const express = require("express");
const Result = require("../models/Result"); 
const router = express.Router();

// CREATE - Result Add Karein
router.post("/", async (req, res) => {
  try {
    const { 
      studentId, rollNo, maths, science, english, examSession, remarks 
    } = req.body;

    // Validation
    if (!studentId || !rollNo || maths === undefined) {
      return res.status(400).json({ ok: false, message: "StudentId, RollNo aur Marks zaroori hain" });
    }

    // Calculation Logic
    const totalMarks = Number(maths) + Number(science) + Number(english);
    const percentage = ((totalMarks / 300) * 100).toFixed(2);
    
    // Simple Grade Logic
    let grade = "F";
    if (percentage >= 80) grade = "A+";
    else if (percentage >= 60) grade = "A";
    else if (percentage >= 40) grade = "B";

    const status = percentage >= 33 ? "Pass" : "Fail";

    const createdResult = await Result.create({
      studentId,
      rollNo,
      subjects: { maths, science, english },
      totalMarks,
      percentage,
      grade,
      status,
      examSession,
      remarks
    });

    return res.status(201).json({ ok: true, data: createdResult });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({ ok: false, message: "Roll Number already exists for this exam" });
    }
    return res.status(500).json({ ok: false, message: error.message });
  }
});

// GET ALL - Sabhi Results Dekhein
router.get("/", async (req, res) => {
  try {
    const items = await Result.find()
      .populate("studentId", "fullName email class") // Student ki details bhi dikhayega
      .sort({ createdAt: -1 });
    return res.json({ ok: true, data: items });
  } catch (error) {
    return res.status(500).json({ ok: false, message: error.message });
  }
});

// DELETE - Result Delete Karein
router.delete("/:id", async (req, res) => {
  try {
    const result = await Result.findByIdAndDelete(req.params.id);
    if (!result) return res.status(404).json({ ok: false, message: "Result not found" });
    return res.json({ ok: true, message: "Result deleted successfully" });
  } catch (error) {
    return res.status(400).json({ ok: false, message: "Invalid ID" });
  }
});

module.exports = router;
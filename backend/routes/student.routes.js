const express = require("express");
const Student = require("../models/Student");
const router = express.Router();

// CREATE
router.post("/", async (req, res) => {
  try {
    const { fullName, email, phone, address, course } = req.body;
    if (!fullName || !email || !phone || !address || !course) {
      return res.status(400).json({ ok: false, message: "All fields are required" });
    }
    const createdStudent = await Student.create({ fullName, email, phone, address, course });
    return res.status(201).json({ ok: true, data: createdStudent });
  } catch (error) {
    if (error.code === 11000) return res.status(409).json({ ok: false, message: "Email already exists" });
    return res.status(500).json({ ok: false, message: error.message });
  }
});

// READ ALL (with Search & Lookup)
router.get("/", async (req, res) => {
  try {
    const searchText = (req.query.search || "").trim();
    const page = Math.max(parseInt(req.query.page || "1", 10), 1);
    const limit = Math.min(Math.max(parseInt(req.query.limit || "10", 10), 1), 1000);
    const skip = (page - 1) * limit;

    const filter = searchText ? {
      $or: [
        { fullName: { $regex: searchText, $options: "i" } },
        { email: { $regex: searchText, $options: "i" } },
        { course: { $regex: searchText, $options: "i" } },
      ],
    } : {};

    const pipeline = [
      { $match: filter },
      { $sort: { createdAt: -1 } },
      { $skip: skip },
      { $limit: limit },
      {
        $lookup: {
          from: "results",
          localField: "_id",
          foreignField: "studentId",
          as: "resultDetails",
        },
      },
      {
        $lookup: {
          from: "fees",
          localField: "_id",
          foreignField: "StudentId",
          as: "feeDetails",
        },
      },
    ];

    const [items, total] = await Promise.all([
      Student.aggregate(pipeline),
      Student.countDocuments(filter),
    ]);

    return res.json({ ok: true, data: items, meta: { page, limit, total, totalPages: Math.ceil(total / limit) } });
  } catch (error) {
    return res.status(500).json({ ok: false, message: error.message });
  }
});

// READ ONE
router.get("/:id", async (req, res) => {
  try {
    const student = await Student.findById(req.params.id);
    if (!student) return res.status(404).json({ ok: false, message: "Student not found" });
    return res.json({ ok: true, data: student });
  } catch (error) {
    return res.status(400).json({ ok: false, message: "Invalid student id" });
  }
});

// UPDATE
router.put("/:id", async (req, res) => {
  try {
    const updatedStudent = await Student.findByIdAndUpdate(
      req.params.id,
      { $set: req.body },
      { new: true, runValidators: true }
    );
    if (!updatedStudent) return res.status(404).json({ ok: false, message: "Student not found" });
    return res.json({ ok: true, data: updatedStudent });
  } catch (error) {
    return res.status(400).json({ ok: false, message: error.message });
  }
});

// DELETE
router.delete("/:id", async (req, res) => {
  try {
    const deletedStudent = await Student.findByIdAndDelete(req.params.id);
    if (!deletedStudent) return res.status(404).json({ ok: false, message: "Student not found" });
    return res.json({ ok: true, message: "Student deleted" });
  } catch (error) {
    return res.status(400).json({ ok: false, message: "Invalid ID" });
  }
});

module.exports = router;
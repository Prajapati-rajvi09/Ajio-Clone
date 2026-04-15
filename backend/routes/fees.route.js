const express = require("express");
const Fees = require("../models/Fees"); 
const router = express.Router();

// 1. CREATE
router.post("/", async (req, res) => {
  try {
    const newFees = await Fees.create(req.body);
    const populatedFees = await Fees.findById(newFees._id).populate("StudentId", "fullName");
    res.status(201).json({ ok: true, data: populatedFees });
  } catch (error) {
    res.status(500).json({ ok: false, message: error.message });
  }
});

// 2. READ ALL
router.get("/", async (req, res) => {
  try {
    const Feess = await Fees.find()
      .populate("StudentId", "fullName email course")
      .sort({ paymentDate: -1 });
    res.json({ ok: true, data: Feess });
  } catch (error) {
    res.status(500).json({ ok: false, message: error.message });
  }
});

// 3. UPDATE
router.put("/:id", async (req, res) => {
  try {
    const updatedFees = await Fees.findByIdAndUpdate(req.params.id, req.body, { new: true })
      .populate("StudentId", "fullName");
    res.json({ ok: true, data: updatedFees });
  } catch (error) {
    res.status(400).json({ ok: false, message: error.message });
  }
});

// 4. DELETE
router.delete("/:id", async (req, res) => {
  try {
    await Fees.findByIdAndDelete(req.params.id);
    res.json({ ok: true, message: "Record deleted" });
  } catch (error) {
    res.status(400).json({ ok: false, message: "Invalid ID" });
  }
});

module.exports = router;
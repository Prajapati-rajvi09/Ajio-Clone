const express = require("express");
const User = require("../models/User");
const router = express.Router();

// REGISTER
router.post("/register", async (req, res) => {
    try {
        console.log("REGISTER BODY:", req.body);
        const { name, email, password, role } = req.body;
        if (!name || !email || !password) {
            console.log("REGISTER VALIDATION FAILED:", { name, email, password });
            return res.status(400).json({ ok: false, message: "All fields are required" });
        }
        const createdUser = await User.create({ name, email, password, role: role || 'user' });
        return res.status(201).json({ ok: true, data: createdUser });
    } catch (error) {
        if (error.code === 11000) return res.status(409).json({ ok: false, message: "Email already exists" });
        return res.status(500).json({ ok: false, message: error.message });
    }
});

// LOGIN (Simple Mock)
router.post("/login", async (req, res) => {
    try {
        const { email, password } = req.body;
        const user = await User.findOne({ email, password });
        if (!user) return res.status(401).json({ ok: false, message: "Invalid email or password" });
        return res.json({
            ok: true, message: "Login successful", data: {
                id: user._id,
                name: user.name,
                email: user.email,
                role: user.role || 'user'
            }
        });
    } catch (error) {
        return res.status(500).json({ ok: false, message: error.message });
    }
});

// GET ALL USERS
router.get("/", async (req, res) => {
    try {
        const users = await User.find().sort({ createdAt: -1 });
        return res.json({ ok: true, data: users });
    } catch (error) {
        return res.status(500).json({ ok: false, message: error.message });
    }
});

// UPDATE USER
router.put("/:id", async (req, res) => {
    try {
        const updatedUser = await User.findByIdAndUpdate(
            req.params.id,
            { $set: req.body },
            { new: true, runValidators: true }
        );
        if (!updatedUser) return res.status(404).json({ ok: false, message: "User not found" });
        return res.json({ ok: true, data: updatedUser });
    } catch (error) {
        return res.status(400).json({ ok: false, message: error.message });
    }
});

// DELETE USER
router.delete("/:id", async (req, res) => {
    try {
        const deletedUser = await User.findByIdAndDelete(req.params.id);
        if (!deletedUser) return res.status(404).json({ ok: false, message: "User not found" });
        return res.json({ ok: true, message: "User deleted" });
    } catch (error) {
        return res.status(400).json({ ok: false, message: "Invalid ID" });
    }
});

module.exports = router;

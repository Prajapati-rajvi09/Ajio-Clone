const express = require("express");
const Product = require("../models/Product");
const router = express.Router();

// GET ALL PRODUCTS
router.get("/", async (req, res) => {
    try {
        const products = await Product.find().sort({ createdAt: -1 });
        res.json({ ok: true, data: products });
    } catch (error) {
        res.status(500).json({ ok: false, message: error.message });
    }
});

// GET SINGLE PRODUCT
router.get("/:id", async (req, res) => {
    try {
        const product = await Product.findById(req.params.id);
        if (!product) return res.status(404).json({ ok: false, message: "Product not found" });
        res.json({ ok: true, data: product });
    } catch (error) {
        res.status(500).json({ ok: false, message: error.message });
    }
});

// CREATE PRODUCT
router.post("/", async (req, res) => {
    try {
        const product = await Product.create(req.body);
        res.status(201).json({ ok: true, data: product });
    } catch (error) {
        res.status(400).json({ ok: false, message: error.message });
    }
});

// UPDATE PRODUCT
router.put("/:id", async (req, res) => {
    try {
        const product = await Product.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );
        if (!product) return res.status(404).json({ ok: false, message: "Product not found" });
        res.json({ ok: true, data: product });
    } catch (error) {
        res.status(400).json({ ok: false, message: error.message });
    }
});

// DELETE PRODUCT
router.delete("/:id", async (req, res) => {
    try {
        const product = await Product.findByIdAndDelete(req.params.id);
        if (!product) return res.status(404).json({ ok: false, message: "Product not found" });
        res.json({ ok: true, message: "Product deleted successfully" });
    } catch (error) {
        res.status(400).json({ ok: false, message: error.message });
    }
});

module.exports = router;

const mongoose = require("mongoose");

const ResultSchema = new mongoose.Schema(
    {
        studentId: { 
            type: mongoose.Schema.Types.ObjectId, 
            ref: "Student", 
            required: true 
        },
        rollNo: {
            type: String,
            required: true,
            unique: true,
            trim: true
        },
        // Subject-wise Marks
        subjects: {
            maths: { type: Number, default: 0, min: 0, max: 100 },
            science: { type: Number, default: 0, min: 0, max: 100 },
            english: { type: Number, default: 0, min: 0, max: 100 }
        },
        // Calculation Fields
        totalMarks: {
            type: Number,
            required: true,
            min: 0
        },
        percentage: {
            type: Number,
            required: true,
            min: 0,
            max: 100
        },
        grade: {
            type: String,
            enum: ["A+", "A", "B", "C", "D", "F"],
            required: true
        },
        status: {
            type: String,
            enum: ["Pass", "Fail", "Pending"],
            default: "Pending"
        },
        examSession: {
            type: String, // Example: "2023-24"
            required: true
        },
        remarks: {
            type: String,
            trim: true
        }
    },
    { timestamps: true }
);

module.exports = mongoose.model("Result", ResultSchema);
const mongoose = require("mongoose");

const AttendanceSchema = new mongoose.Schema(
    {
        studentId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Student",
            required: true,
        },
        date: {
            type: Date,
            default: Date.now,
            required: true,
        },
        status: {
            type: String,
            enum: ["Present", "Absent", "Late", "Half-day", "On Leave"],
            default: "Absent",
            required: true,
        },
    },
    { timestamps: true }
);

module.exports = mongoose.model("Attendance", AttendanceSchema);

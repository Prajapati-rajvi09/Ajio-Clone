const express = require("express");
const Attendance = require("../models/Attendance");
const router = express.Router();

// CREATE Single Attendance Record
router.post("/", async (req, res) => {
    try {
        const { studentId, date, status } = req.body;
        if (!studentId || !date || !status) {
            return res.status(400).json({ ok: false, message: "All fields are required" });
        }

        // Check if attendance already exists for this student on this date
        // Note: This is a basic check. You might want to strip time from date for checking.
        const startOfDay = new Date(date);
        startOfDay.setHours(0, 0, 0, 0);
        const endOfDay = new Date(date);
        endOfDay.setHours(23, 59, 59, 999);

        const existingAttendance = await Attendance.findOne({
            studentId,
            date: { $gte: startOfDay, $lte: endOfDay },
        });

        if (existingAttendance) {
            return res
                .status(409)
                .json({ ok: false, message: "Attendance already marked for this date" });
        }

        const createdAttendance = await Attendance.create({ studentId, date, status });
        return res.status(201).json({ ok: true, data: createdAttendance });
    } catch (error) {
        return res.status(500).json({ ok: false, message: error.message });
    }
});

// BULK CREATE Attendance (for marking multiple students at once)
router.post("/bulk", async (req, res) => {
    try {
        const { attendanceData } = req.body; // Expecting array of { studentId, date, status }

        if (!attendanceData || !Array.isArray(attendanceData) || attendanceData.length === 0) {
            return res.status(400).json({ ok: false, message: "Invalid data format" });
        }

        // Optional: Filter out duplicates or perform validation per item

        const results = await Attendance.insertMany(attendanceData);
        return res.status(201).json({ ok: true, data: results });
    } catch (error) {
        return res.status(500).json({ ok: false, message: error.message });
    }
});

// GET Attendance Records (with optional filters)
router.get("/", async (req, res) => {
    try {
        const { date, studentId, month, year } = req.query;
        let filter = {};

        if (studentId) {
            filter.studentId = studentId;
        }

        if (date) {
            const startOfDay = new Date(date);
            startOfDay.setHours(0, 0, 0, 0);
            const endOfDay = new Date(date);
            endOfDay.setHours(23, 59, 59, 999);
            filter.date = { $gte: startOfDay, $lte: endOfDay };
        } else if (month && year) {
            // Filter by month
            const statusDate = new Date(parseInt(year), parseInt(month) - 1, 1);
            const startDate = new Date(statusDate.getFullYear(), statusDate.getMonth(), 1);
            const endDate = new Date(statusDate.getFullYear(), statusDate.getMonth() + 1, 0, 23, 59, 59, 999);
            filter.date = { $gte: startDate, $lte: endDate };
        }

        const attendanceRecords = await Attendance.find(filter)
            .populate("studentId", "fullName email") // Populate student details
            .sort({ date: -1 });

        return res.json({ ok: true, data: attendanceRecords });
    } catch (error) {
        return res.status(500).json({ ok: false, message: error.message });
    }
});

module.exports = router;

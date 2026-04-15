const mongoose = require("mongoose");
require("dotenv").config();
const Attendance = require("./models/Attendance");
const Student = require("./models/Student");

async function debugAttendance() {
    try {
        const mongoUri = process.env.MONGODB_URI;
        console.log("Connecting to DB...");
        await mongoose.connect(mongoUri);
        console.log("Connected.");

        // 1. List Indexes
        const indexes = await mongoose.connection.collection("attendances").indexes();
        console.log("\nCurrent Indexes on 'attendances':");
        console.log(JSON.stringify(indexes, null, 2));

        // 2. Try to find a student to use for test
        const student = await Student.findOne();
        if (!student) {
            console.log("No students found to test attendance.");
            process.exit(0);
        }
        console.log(`\nFound student: ${student._id} (${student.fullName})`);

        // 3. Try to create a dummy attendance record
        const date = new Date();
        console.log(`Attempting to mark attendance for date: ${date}`);

        // Check if one already exists to avoid intentional dup error in test
        const exists = await Attendance.findOne({ studentId: student._id });
        if (exists) {
            console.log("Attendance record already exists for this student. Deleting it to test insertion...");
            await Attendance.deleteOne({ _id: exists._id });
        }

        const newRecord = await Attendance.create({
            studentId: student._id,
            date: date,
            status: "Present"
        });

        console.log("\n✅ Test Insertion Successful:", newRecord);

        // Clean up
        await Attendance.deleteOne({ _id: newRecord._id });
        console.log("Test record cleaned up.");

    } catch (error) {
        console.error("\n❌ ERROR during diagnostic:", error);
    } finally {
        await mongoose.disconnect();
        process.exit(0);
    }
}

debugAttendance();

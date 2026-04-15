const mongoose = require("mongoose");
require("dotenv").config();

async function dropBadIndex() {
    try {
        const mongoUri = process.env.MONGODB_URI;
        await mongoose.connect(mongoUri);
        console.log("Connected.");

        // The problematic index is 'student_1_date_1' because the field 'student' is effectively null/undefined for all records
        // causing a conflict when more than one student has attendance on the same date (null + date duplicates).
        console.log("Dropping index 'student_1_date_1'...");
        try {
            await mongoose.connection.collection("attendances").dropIndex("student_1_date_1");
            console.log("✅ Dropped 'student_1_date_1' successfully.");
        } catch (e) {
            console.log("⚠️  Could not drop 'student_1_date_1' (maybe it doesn't exist): " + e.message);
        }

        // Also dropping 'studentId_1_date_1' just in case, to let the application logic handle uniqueness (Start/End of day check)
        // strict unique index on 'date' can be tricky if times vary slightly.
        console.log("Dropping index 'studentId_1_date_1'...");
        try {
            await mongoose.connection.collection("attendances").dropIndex("studentId_1_date_1");
            console.log("✅ Dropped 'studentId_1_date_1' successfully.");
        } catch (e) {
            console.log("⚠️  Could not drop 'studentId_1_date_1': " + e.message);
        }

        process.exit(0);
    } catch (error) {
        console.error(error);
        process.exit(1);
    }
}

dropBadIndex();

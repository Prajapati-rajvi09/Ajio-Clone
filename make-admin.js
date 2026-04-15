const mongoose = require("mongoose");
const path = require("path");
require("dotenv").config({ path: path.join(__dirname, "backend", ".env") });
const User = require("./backend/models/User");

async function makeAdmin() {
    try {
        const email = process.argv[2];
        if (!email) {
            console.log("Usage: node make-admin.js your-email@example.com");
            process.exit(1);
        }

        const mongoUri = process.env.MONGODB_URI;
        if (!mongoUri) {
            console.log("MONGODB_URI not found in .env");
            process.exit(1);
        }

        await mongoose.connect(mongoUri);
        const user = await User.findOneAndUpdate({ email: email.toLowerCase() }, { role: "admin" }, { new: true });

        if (user) {
            console.log(`SUCCESS: User ${email} is now an Admin!`);
        } else {
            console.log(`ERROR: User with email ${email} not found.`);
        }

        await mongoose.disconnect();
    } catch (error) {
        console.error("Error:", error.message);
    }
}

makeAdmin();

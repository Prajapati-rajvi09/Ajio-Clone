const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const studentRoutes = require("./routes/student.routes");
const resultRoutes = require("./routes/result.route");
const feesRoutes = require("./routes/fees.route");
const attendanceRoutes = require("./routes/attendance.route");
const authRoutes = require("./routes/auth.routes");
const productRoutes = require("./routes/product.routes");


const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// Health check
app.get("/", (req, res) => {
  res.json({ ok: true, message: "Student CRUD API running" });
});

// Routes
app.use("/api/students", studentRoutes);
app.use("/api/fees", feesRoutes);
app.use("/api/result", resultRoutes);
app.use("/api/attendance", attendanceRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/products", productRoutes);


// DB + Server start
async function startServer() {
  try {
    const mongoUri = process.env.MONGODB_URI;
    if (!mongoUri) throw new Error("MONGODB_URI missing in .env");

    await mongoose.connect(mongoUri);
    console.log("✅ MongoDB connected");


    const port = Number(process.env.PORT || 5000);
    app.listen(port, () => console.log(`✅ Server started on port ${port}`));
  } catch (error) {
    console.error("❌ Server start error:", error.message);
    process.exit(1);
  }
}

startServer();
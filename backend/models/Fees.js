const mongoose = require("mongoose");

const FeesSchema = new mongoose.Schema(
  {
    StudentId: { 
      type: mongoose.Schema.Types.ObjectId, 
      ref: "Student", 
      required: true 
    },
    amountPaid: { type: Number, required: true, min: 0 },
    feeType: {
      type: String,
      required: true,
      enum: ["Tuition", "Admission", "Exam", "Library", "Other"],
      default: "Tuition"
    },
    paymentMode: {
      type: String,
      required: true,
      enum: ["Cash", "Online", "Cheque", "Bank Transfer"],
      trim: true
    },
    paymentDate: { 
      type: Date, 
      default: Date.now 
    },
    status: {
      type: String,
      enum: ["Pending", "Paid", "Failed"],
      default: "Paid"
    },
    remarks: { type: String, trim: true }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Fee", FeesSchema);
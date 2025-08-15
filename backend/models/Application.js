import mongoose from "mongoose";
import path from "path";

const applicationSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    status: {
      type: String,
      enum: ["pending", "under_review", "approved", "rejected"],
      default: "pending",
    },
    documents: {
      photograph: String,
      signature: String,
      marksheet10th: String,
      marksheet12th: String,
      domicile: String,
      income: String,
      category: String,
      admissionProof: String,
      feeStructure: String,
      undertaking: String,
    },
    statusHistory: [
      {
        status: String,
        changedAt: { type: Date, default: Date.now },
        notes: String,
      },
    ],
    submissionDate: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

// Add status tracking middleware
applicationSchema.pre("save", function (next) {
  if (this.isModified("status")) {
    this.statusHistory.push({
      status: this.status,
      notes: `Status changed to ${this.status}`,
    });
  }
  next();
});

const Application = mongoose.model("Application", applicationSchema);
export default Application;

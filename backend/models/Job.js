const mongoose = require("mongoose");

const jobSchema = new mongoose.Schema(
  {
    company: { type: String, required: [true, "Company name is required"], trim: true },
    jobTitle: { type: String, required: [true, "Job title is required"], trim: true },
    jobDescription: { type: String, trim: true, default: "" },
    applicationDate: { type: Date, required: [true, "Application date is required"] },
    location: { type: String, required: [true, "Location is required"], trim: true },
    jobType: {
      type: String,
      required: [true, "Job type is required"],
      enum: ["Full-time", "Part-time", "Internship", "Contract"],
    },
    status: {
      type: String,
      enum: ["Applied", "Online Assessment", "Interview", "Selected", "Rejected"],
      default: "Applied",
    },
    jobUrl: { type: String, trim: true, default: "" },
    notes: { type: String, trim: true, default: "" },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Job", jobSchema);
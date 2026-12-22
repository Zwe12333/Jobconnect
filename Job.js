import mongoose from "mongoose";

const jobSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true, maxlength: 100 },
  company: { type: String, required: true, trim: true, maxlength: 100 },
  location: { type: String, required: true, trim: true, maxlength: 100 },
  type: { type: String, enum: ["Full-time", "Part-time", "Contract", "Internship", "Remote"], default: "Full-time" },
  category: { type: String, trim: true, maxlength: 60, default: "General" },
  salary: { type: String, trim: true, maxlength: 60, default: "Not specified" },
  description: { type: String, required: true, trim: true, maxlength: 5000 },
  requirements: { type: String, trim: true, maxlength: 3000, default: "" },
  employer: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true }
}, { timestamps: true });

export default mongoose.model("Job", jobSchema);

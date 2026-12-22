import { Router } from "express";
import mongoose from "mongoose";
import Application from "../models/Application.js";
import Job from "../models/Job.js";
import { protect, allowRoles } from "../middleware/auth.js";

const router = Router();

router.get("/mine", protect, allowRoles("seeker"), async (req, res, next) => {
  try {
    const applications = await Application.find({ applicant: req.user._id })
      .populate({ path: "job", select: "title company location type" })
      .sort({ createdAt: -1 });
    res.json({ applications });
  } catch (error) { next(error); }
});

router.get("/received", protect, allowRoles("employer"), async (req, res, next) => {
  try {
    const jobs = await Job.find({ employer: req.user._id }).select("_id");
    const applications = await Application.find({ job: { $in: jobs.map((job) => job._id) } })
      .populate({ path: "job", select: "title company" })
      .populate({ path: "applicant", select: "name email" })
      .sort({ createdAt: -1 });
    res.json({ applications });
  } catch (error) { next(error); }
});

router.patch("/:id/status", protect, allowRoles("employer"), async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({ message: "Invalid application ID." });
    const allowed = ["Submitted", "Reviewing", "Shortlisted", "Rejected"];
    if (!allowed.includes(req.body.status)) return res.status(400).json({ message: "Invalid application status." });

    const application = await Application.findById(req.params.id).populate("job");
    if (!application) return res.status(404).json({ message: "Application not found." });
    if (String(application.job.employer) !== String(req.user._id)) {
      return res.status(403).json({ message: "You can only update applications for your own jobs." });
    }
    application.status = req.body.status;
    await application.save();
    res.json({ application });
  } catch (error) { next(error); }
});

export default router;

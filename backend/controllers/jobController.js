const mongoose = require("mongoose");
const Job = require("../models/Job");

const escapeRegex = (text) => text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

// GET /api/jobs?search=...&status=...
const getJobs = async (req, res, next) => {
  try {
    const { search, status } = req.query;
    const query = {};
    if (status && status !== "All") query.status = status;
    if (search) {
      const regex = new RegExp(escapeRegex(search), "i");
      query.$or = [{ company: regex }, { jobTitle: regex }];
    }
    const jobs = await Job.find(query).sort({ createdAt: -1 });
    res.json(jobs);
  } catch (err) {
    next(err);
  }
};

// GET /api/jobs/stats
const getStats = async (req, res, next) => {
  try {
    const counts = await Job.aggregate([{ $group: { _id: "$status", count: { $sum: 1 } } }]);
    const stats = { total: 0, Applied: 0, "Online Assessment": 0, Interview: 0, Selected: 0, Rejected: 0 };
    counts.forEach((c) => {
      stats[c._id] = c.count;
      stats.total += c.count;
    });
    res.json(stats);
  } catch (err) {
    next(err);
  }
};

// POST /api/jobs
const createJob = async (req, res, next) => {
  try {
    const job = await Job.create(req.body);
    res.status(201).json(job);
  } catch (err) {
    next(err);
  }
};

// PUT /api/jobs/:id
const updateJob = async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      res.status(400);
      throw new Error("Invalid job id");
    }
    const job = await Job.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!job) {
      res.status(404);
      throw new Error("Job application not found");
    }
    res.json(job);
  } catch (err) {
    next(err);
  }
};

// DELETE /api/jobs/:id
const deleteJob = async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      res.status(400);
      throw new Error("Invalid job id");
    }
    const job = await Job.findByIdAndDelete(req.params.id);
    if (!job) {
      res.status(404);
      throw new Error("Job application not found");
    }
    res.json({ message: "Job application deleted" });
  } catch (err) {
    next(err);
  }
};

module.exports = { getJobs, getStats, createJob, updateJob, deleteJob };
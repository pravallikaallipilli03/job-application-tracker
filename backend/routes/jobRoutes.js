const express = require("express");
const { getJobs, getStats, createJob, updateJob, deleteJob } = require("../controllers/jobController");

const router = express.Router();

router.get("/stats", getStats); // must come before "/:id"
router.route("/").get(getJobs).post(createJob);
router.route("/:id").put(updateJob).delete(deleteJob);

module.exports = router;
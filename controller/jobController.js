const jobRepo = require('../repository/jobRepo.js');

/**
 * Company creates a job
 */
const createJob = async (req, res) => {
  try {
    const { questions, noOfOpenings } = req.body;

    // Validation
    if (!questions || !Array.isArray(questions) || questions.length === 0) {
      return res.status(400).json({ success: false, message: "Questions must be a non-empty array" });
    }

    if (!noOfOpenings || typeof noOfOpenings !== "number") {
      return res.status(400).json({ success: false, message: "noOfOpenings must be a number" });
    }

    // Get company ID from authenticated user
    const companyId = req.user._id;

    // Save job via repo
    const job = await jobRepo.createJob({ companyId, questions, noOfOpenings });

    res.status(201).json({ success: true, message: "Job created successfully", job });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: error.message || "Server error" });
  }
};

/**
 * Student applies to a job
 */
const applyJob = async (req, res) => {
  try {
    const { jobId } = req.params;
    const { answers } = req.body;

    // Validation
    if (!answers || !Array.isArray(answers) || answers.length === 0) {
      return res.status(400).json({ success: false, message: "Answers must be a non-empty array" });
    }

    // Apply to job via repo
    const job = await jobRepo.applyToJob({ jobId, answers }); // no studentId stored

    res.status(200).json({ success: true, message: "Applied successfully", job });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: error.message || "Server error" });
  }
};

module.exports = {
  createJob,
  applyJob
};

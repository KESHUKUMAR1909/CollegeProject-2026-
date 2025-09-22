const Job = require('../models/job'); // Adjust the path if needed

const createJob = async ({ companyId, questions, noOfOpenings }) => {
  const job = new Job({
    company: companyId,
    questions,
    noOfOpenings
  });

  return await job.save();
};


const applyToJob = async ({ jobId, answers, studentId }) => {
  const job = await Job.findById(jobId);
  if (!job) throw new Error("Job not found");

  if (!answers || answers.length !== job.questions.length) {
    throw new Error("Number of answers must match number of questions");
  }

  // Add applicant's answers (optionally store studentId)
  const appliedEntry = { answers };
  if (studentId) appliedEntry.student = studentId; // optional

  job.applied.push(appliedEntry);

  return await job.save();
};

module.exports = {
  createJob,
  applyToJob
};

const Job = require('../models/job');

const createJob = async ({ companyId, questions, noOfOpenings }) => {
  const job = new Job({
    company: companyId,
    questions,
    noOfOpenings
  });

  return await job.save();
};


const applyToJob = async ({ jobId, answers }) => {
  const job = await Job.findById(jobId);
  if (!job) throw new Error("Job not found");

  if (!answers || answers.length !== job.questions.length) {
    throw new Error("Number of answers must match number of questions");
  }

  job.applied.push({ answers }); 

  return await job.save();
};

module.exports = {
  createJob,
  applyToJob
};

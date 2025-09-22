const express = require('express');
const router = express.Router();
const jobController = require('../controllers/jobController');
const authMiddleware = require('../middlewares/authMiddleware.js');
const isCompany = require('../middlewares/isCompany.js');

router.post('/company/job',authMiddleware , isCompany , jobController.createJob);
router.post('/student/job/:jobId/apply', jobController.applyJob);

module.exports = router;

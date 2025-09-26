const express = require('express');
const router = express.Router();
const authMiddlware = require('../middlewares/authMiddleware.js');
const appController = require('../controller/appController.js')

// Writing the get requests for the suggestions + feed 

router.get('/getFeed' , authMiddlware , appController.getFeed);

router.get('/getJobs' , authMiddlware , appController.getJobs);
const express = require('express');
const router = express.Router();
const authMiddlware = require('../middlewares/authMiddleware.js');



// Writing the get requests for the suggestions + feed 

router.get('/getFeed' , authMiddlware , appController.getFeed);
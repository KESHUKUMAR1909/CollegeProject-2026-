const express = require('express');
const router = express.Router();
const authMiddleware = require('../middlewares/authMiddleware.js')
const followController = require('../controller/followController.js')
router.post('/follow/:toId/' , authMiddleware  , followController.followUser);
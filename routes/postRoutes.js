const express = require('express');
const router = express.Router();
const authMiddleware = require('../middlewares/authMiddleware.js');
const postController = require('../controller/postConroller.js');
const upload = require('../middlewares/upload.js');


router.post('/create' ,authMiddleware ,upload.single('media') ,  postController.createPost);
router.post('/post/:postId/like' , authMiddleware , postController.likePost);
router.post('/post/:postId/comment' , authMiddleware , postController.commentPost);
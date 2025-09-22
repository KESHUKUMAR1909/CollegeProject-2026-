const postRepo = require('../repository/postRepo.js');

const createPost = async (req, res) => {
  try {
    // Attach user ID from auth middleware
    req.body.user = req.user._id;

    // Attach media URL if file uploaded
    if (req.file) {
      req.body.mediaUrl = req.file.path;
      req.body.mediaType = req.file.mimetype;
    }

    const post = await postRepo.create(req.body);

    return res.status(201).json({
      success: true,
      message: "Post created successfully",
      post
    });
  } catch (err) {
    console.error(err);
    return res.status(500).json({
      success: false,
      message: "Failed to create post",
      error: err.message
    });
  }
};

const likePost = async (req, res) => {
  const postId = req.params.postId;
  const userId = req.user._id;

  try {
    const updatedPost = await postRepo.likePost({ postId, userId });

    return res.status(200).json({
      success: true,
      message: 'Post liked successfully',
      likes: updatedPost.likes.length,
    });
  } catch (err) {
    console.error(err);
    return res.status(500).json({
      success: false,
      message: 'Unable to like the post',
      error: err.message,
    });
  }
};

const commentPost = async (req, res) => {
  const postId = req.params.postId;
  const userId = req.user._id;
  const { text } = req.body;

  if (!text) {
    return res.status(400).json({
      success: false,
      message: "Comment text is required"
    });
  }

  try {
    const updatedPost = await postRepo.commentPost({ postId, userId, text });

    return res.status(200).json({
      success: true,
      message: "Comment added successfully",
      comments: updatedPost.comments
    });
  } catch (err) {
    console.error(err);
    return res.status(500).json({
      success: false,
      message: "Unable to add comment",
      error: err.message
    });
  }
};

const deletePost = async (req, res) => {
  const postId = req.params.postId;

  try {
    const deletedPost = await postRepo.deletePost({ postId });

    return res.status(200).json({
      success: true,
      message: "Post deleted successfully",
      post: deletedPost
    });
  } catch (err) {
    console.error(err);
    return res.status(500).json({
      success: false,
      message: "Unable to delete post",
      error: err.message
    });
  }
};

module.exports = { createPost, likePost, commentPost, deletePost };

const Post = require('../model/postModel');

// Create a new post
const create = async (postData) => {
  try {
    const newPost = await Post.create(postData);
    return newPost;
  } catch (err) {
    console.error("Error creating post:", err);
    throw new Error("Could not create post");
  }
};

// Like a post
const likePost = async ({ postId, userId }) => {
  try {
    const post = await Post.findById(postId);
    if (!post) throw new Error("Post not found");

    if (post.likes.includes(userId)) {
      throw new Error("User already liked this post");
    }

    post.likes.push(userId);
    await post.save();

    return post;
  } catch (err) {
    console.error("Error liking post:", err);
    throw new Error(err.message || "Could not like post");
  }
};

// Comment on a post
const commentPost = async ({ postId, userId, text }) => {
  try {
    const post = await Post.findById(postId);
    if (!post) throw new Error("Post not found");

    // Add new comment (allow multiple comments by same user)
    post.comments.push({ user: userId, text });
    await post.save();

    return post;
  } catch (err) {
    console.error("Error commenting on post:", err);
    throw new Error(err.message || "Could not add comment");
  }
};

// Delete a post
const deletePost = async ({ postId }) => {
  try {
    const deletedPost = await Post.findByIdAndDelete(postId);
    if (!deletedPost) throw new Error("Post not found");
    return deletedPost;
  } catch (err) {
    console.error("Error deleting post:", err);
    throw new Error(err.message || "Could not delete post");
  }
};

module.exports = {
  create,
  likePost,
  commentPost,
  deletePost
};

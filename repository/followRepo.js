const User = require('../model/userModel.js');

const followUser = async ({ toId, userId }) => {
  try {
    if (toId === userId) throw new Error("You cannot follow yourself");

    const follower = await User.findById(userId); 
    const following = await User.findById(toId);  

    if (!follower || !following) throw new Error("User not found");

    // Check if already following
    if (follower.following.includes(toId)) {
      throw new Error("Already following this user");
    }

    // Add to following & followers
    follower.following.push(toId);
    following.followers.push(userId);

    // Save both users
    await follower.save();
    await following.save();

    return { follower, following };
  } catch (error) {
    console.error("Error in followUser:", error);
    throw new Error(error.message || "Could not follow user");
  }
};

module.exports = {
  followUser
};

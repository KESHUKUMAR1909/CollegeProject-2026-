const followRepo = require('../repository/followRepo.js');

const followUser = async (req, res) => {
  const toId = req.params.toId;
  const userId = req.user._id; // use _id from auth middleware

  try {
    const { followerUser, targetUser } = await followRepo.followUser({ toId, userId });

    return res.status(200).json({
      success: true,
      message: "You started following this user",
      yourFollowing: followerUser.following,   // logged-in user's following list
      targetFollowers: targetUser.followers     // target user's followers list
    });
  } catch (err) {
    console.error(err);
    return res.status(500).json({
      success: false,
      message: "Unable to follow user",
      error: err.message
    });
  }
};

module.exports = {
  followUser
};

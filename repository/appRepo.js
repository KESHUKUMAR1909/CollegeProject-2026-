const User = require("../models/userModel");
const Post = require("../models/postModel");

// ================== GET FEED (Repo Function) ==================
const getFeed = async (body) => {
  try {
    const userId = body._id;

    // 1. Find user
    const user = await User.findById(userId).lean();
    if (!user) return null;

    // 2. Collect ids for feed (self + following)
    const ids = [user._id, ...user.following];

    // 3. Fetch posts
    const posts = await Post.find({ user: { $in: ids } })
      .sort({ createdAt: -1 })
      .populate("user", "name profileImage role")
      .populate("likes", "name profileImage")
      .populate("comments.user", "name profileImage")
      .lean();

    return posts; // just return docs
  } catch (error) {
    throw new Error("Error fetching feed: " + error.message);
  }
};

// ================== GET SUGGESTIONS (Repo Function) ==================
const getSuggestions = async (body) => {
  try {
    const userId = body._id;

    const user = await User.findById(userId).lean();
    if (!user) return null;

    const excludedIds = [user._id, ...user.following];

    const suggestions = await User.find({ _id: { $nin: excludedIds } })
      .select("name profileImage role bio")
      .limit(10)
      .lean();

    return suggestions;
  } catch (error) {
    throw new Error("Error fetching suggestions: " + error.message);
  }
};



const Job = require("../models/jobModel");

const getJobs = async (userId) => {
  // Example: fetch all jobs except those posted by the current user
  const jobs = await Job.find({ createdBy: { $ne: userId } })
    .sort({ createdAt: -1 })
    .lean();

  return {
    count: jobs.length,
    jobs,
  };
};



module.exports = { getFeed, getSuggestions , getJobs };

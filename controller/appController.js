const appRepo = require("../repository/appRepo");

// ================== GET FEED (Controller) ==================
const getFeed = async (req, res) => {
  try {
    const userId = req.user._id || req.body._id;
    const feed = await appRepo.getFeed(userId);

    return res.status(200).json({
      success: true,
      message: "Feed fetched successfully",
      ...feed,
    });
  } catch (error) {
    console.error("Error fetching feed:", error.message);
    return res.status(500).json({
      success: false,
      message: error.message || "Server error while fetching feed",
    });
  }
};

// ================== GET SUGGESTIONS (Controller) ==================
const getSuggestions = async (req, res) => {
  try {
    const userId = req.user._id || req.body._id;
    const suggestions = await appRepo.getSuggestions(userId);

    return res.status(200).json({
      success: true,
      message: "Suggestions fetched successfully",
      ...suggestions,
    });
  } catch (error) {
    console.error("Error fetching suggestions:", error.message);
    return res.status(500).json({
      success: false,
      message: error.message || "Server error while fetching suggestions",
    });
  }
};



const appRepo = require("../repository/appRepo");

const getJobs = async (req, res) => {
  try {
    const userId = req.user._id;

    // Call repository function
    const jobs = await appRepo.getJobs(userId);

    return res.status(200).json({
      success: true,
      message: "Jobs fetched successfully",
      ...jobs, // spread if repo returns { count, jobs }
    });
  } catch (error) {
    console.error("Error fetching jobs:", error.message);
    return res.status(500).json({
      success: false,
      message: error.message || "Server error while fetching jobs",
    });
  }
};

module.exports = { getJobs };


module.exports = { getFeed, getSuggestions };

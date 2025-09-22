const User = require("../model/userModel");

const isCompany = async (req, res, next) => {
  try {
    const userId = req.user._id; 
    const checkUser = await User.findById(userId);

    if (!checkUser) {
      return res.status(404).json({ success: false, message: "User not found" });
    }

    if (checkUser.role !== "Company") {
      return res.status(403).json({ success: false, message: "Only companies can access this route" });
    }

    next(); // user is a company, allow access
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

module.exports = isCompany;

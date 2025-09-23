const userRepo = require('../repository/userRepo.js');
const crypto = require("crypto");

// STEP 1: Create user (send OTP etc.)
const registerFirst = async (req, res) => {
  const body = req.body;
  console.log("Entering in the first Register Part");

  try {
    const response = await userRepo.createUserModel(body);
    console.log(response);

    if (!response.success) {
      return res.status(400).json(response);
    }

    return res.status(201).json(response);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ success: false, message: "Server Error" });
  }
};

// STEP 2: Verify OTP
const registerSecond = async (req, res) => {
  const body = req.body;
  console.log("Entering in the Second Register Part");

  try {
    const response = await userRepo.verifyOtp(body);

    if (!response.success) {
      return res.status(400).json(response);
    }

    return res.status(200).json(response);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ success: false, message: "Server Error" });
  }
};

// STEP 3: Set role (student / company)
const registerThird = async (req, res) => {
  const body = req.body;
  console.log("Entering in the Third Register Part");

  try {
    const response = await userRepo.setUserRole(body);

    if (!response.success) {
      return res.status(400).json(response);
    }

    return res.status(200).json(response);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ success: false, message: "Server Error" });
  }
};

// STEP 4: Fill role details (education / company details)
const registerFourth = async (req, res) => {
  const body = req.body;
  console.log("Entering in the Fourth Register Part");

  try {
    const response = await userRepo.fillRoleDetails(body);

    if (!response.success) {
      return res.status(400).json(response);
    }

    return res.status(200).json(response);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ success: false, message: "Server Error" });
  }
};

// STEP 5: Final (upload profile + banner image, complete profile)
const registerFinal = async (req, res) => {
  console.log("Entering in the final Register Part");

  try {
    const body = req.body;

    // Handle both files
    const profileImage = req.files?.profileImage ? req.files.profileImage[0].path : null;
    const bannerImage = req.files?.bannerImage ? req.files.bannerImage[0].path : null;

    const response = await userRepo.completeProfile(body, { profileImage, bannerImage });

    if (!response.success) {
      return res.status(400).json(response);
    }

    return res.status(200).json(response);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ success: false, message: "Server Error" });
  }
};

const login = async (req, res) => {
  try {
    const body = req.body;

    // Generate random token
    const token = crypto.randomBytes(32).toString("hex");
    body.token = token;

    console.log("Login request body:", body);

    // Call login from repo
    const response = await userRepo.login(body);

    if (!response.success) {
      return res.status(400).json(response);
    }

    return res.status(200).json(response);
  } catch (error) {
    console.error("Login error:", error);
    return res.status(500).json({ success: false, message: "Server Error" });
  }
};



const getMyProfile = async (req, res) => {
  const userId = req.user._id;

  try {
    const userProfile = await userRepo.getProfile(userId);

    if (!userProfile) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "User fetched successfully",
      user: userProfile,
    });
  } catch (error) {
    console.error("Error fetching user profile:", error.message);

    return res.status(500).json({
      success: false,
      message: "Can't get the user, please try again later",
      error: error.message, // return only message, not full error object
    });
  }
};



const getUserProfile = async (req, res) => {
  const userId = req.params.userId; 

  try {
    const userProfile = await userRepo.getProfile(userId); 
    // this now returns { user, posts }

    if (!userProfile) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "User fetched successfully",
      data: userProfile,
    });
  } catch (error) {
    console.error("Error fetching user profile:", error.message);

    return res.status(500).json({
      success: false,
      message: "Can't get the user, please try again later",
      error: error.message, 
    });
  }
};



module.exports = {
  registerFirst,
  registerSecond,
  registerThird,
  registerFourth,
  registerFinal,
  login,
  getMyProfile,
  getUserProfile
};

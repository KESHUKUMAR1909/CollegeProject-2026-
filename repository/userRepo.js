const mongoose = require('mongoose');
const User = require('../model/userModel.js');
const generateOTP = require('../utils/generateOTP.js');
const bcrypt = require('bcryptjs');
const sendEmail = require('../utils/sendMail.js');
const Post = require('../model/postModel.js');
// ================== Check if User Exists ==================
const isUserExist = async (email) => {
    const user = await User.findOne({ email });
    return !!user; // true if exists
};



const verifyToken = async (email, token) => {
    const user = await User.findOne({ email });

    if (!user) {
        return { success: false, message: "User not found. Please make a valid request." };
    }

    const isVerified = user.token === token;

    if (!isVerified) {
        return { success: false, message: "Invalid token. Please make a valid request." };
    }

    return {
        success: true,
        message: "User verified successfully",
        data: {
            userId: user._id,
            token: user.token,
            email: user.email
        }
    };
};

module.exports = verifyToken;

// ================== STEP 1: Create User + Send OTP ==================
const createUserModel = async (data) => {
    try {
        console.log("Data of the user:", data);

        const isExist = await isUserExist(data.email);
        if (isExist) {
            return { success: false, message: "User already exists" };
        }

        let otp = generateOTP().toString();

        // Send OTP via Email
        const emailSent = await sendEmail(
            data.email,
            "Your OTP for registration",
            `Your OTP is: ${otp}`
        );
        if (!emailSent) {
            return { success: false, message: "Failed to send OTP email" };
        }

        // Hash OTP
        const hashedOtp = await bcrypt.hash(otp, 10);

        const user = await User.create({
            ...data,
            otp: hashedOtp,
            isVerified: false
        });

        return { success: true, message: "User created successfully. Please verify OTP.", userId: user._id };
    } catch (error) {
        console.error(error);
        return { success: false, message: "Error while creating user" };
    }
};

// ================== STEP 2: Verify OTP ==================
const verifyOtp = async (data) => {
    try {
        console.log("Verify OTP repo layer");

        const user = await User.findOne({ email: data.email });
        if (!user) {
            return { success: false, message: "User not found. Please register first." };
        }

        const isMatch = await bcrypt.compare(data.otp, user.otp);
        if (!isMatch) {
            return { success: false, message: "Invalid OTP. Please try again." };
        }

        // Clear OTP + mark verified
        user.otp = null;
        user.isVerified = true;
        await user.save();

        return { success: true, message: "OTP verified successfully", userId: user._id, token: user.token };
    } catch (error) {
        console.error(error);
        return { success: false, message: "Error while verifying OTP" };
    }
};

// ================== STEP 3: Set Role ==================
const setUserRole = async (data) => {
    try {
        console.log("Set Role repo layer");

        const user = await User.findOne({ email: data.email });
        if (!user) {
            return { success: false, message: "User not found. Please register first." };
        }

        // Match against schema enums
        const validRoles = ["Student", "Company", "Working Professional"];
        if (!validRoles.includes(data.role)) {
            return { success: false, message: "Invalid role. Must be Student, Company, or Working Professional." };
        }

        user.role = data.role;
        await user.save();

        return { success: true, message: "Role updated successfully", userId: user._id };
    } catch (error) {
        console.error(error);
        return { success: false, message: "Error while setting role" };
    }
};

// ================== STEP 4: Fill Role Based Details ==================
const fillRoleDetails = async (data) => {
    try {
        console.log("Fill Role Details repo layer");

        const user = await User.findOne({ email: data.email });
        if (!user) {
            return { success: false, message: "User not found. Please register first." };
        }

        if (user.role === "Student") {
            user.student = {
                university: data.university,
                course: data.course,
                startYear: data.startYear,
                endYear: data.endYear
            };
        } else if (user.role === "Company") {
            user.company = {
                companyName: data.companyName,
                industry: data.industry,
                employeesCount: data.employeesCount,
                website: data.website,
                location: data.location
            };
        } else if (user.role === "Working Professional") {
            user.professional = {
                jobTitle: data.jobTitle,
                company: data.company,
                experience: data.experience,
                skills: data.skills
            };
        }

        await user.save();

        return { success: true, message: "Details updated successfully", userId: user._id, user };
    } catch (error) {
        console.error(error);
        return { success: false, message: "Error while filling role details" };
    }
};


// ================== STEP 5: Final Profile Setup ==================
const completeProfile = async (data, files) => {
    try {
        console.log("Complete Profile repo layer");

        const user = await User.findOne({ email: data.email });
        if (!user) {
            return { success: false, message: "User not found. Please register first." };
        }

        // Cloudinary uploaded files
        if (files?.profileImage) user.profileImage = files.profileImage;
        if (files?.bannerImage) user.bannerImage = files.bannerImage;

        // Other profile details
        user.bio = data.bio ?? user.bio;
        user.location = data.location ?? user.location;
        user.website = data.website ?? user.website;

        user.socialLinks = {
            github: data.github ?? user.socialLinks?.github,
            linkedin: data.linkedin ?? user.socialLinks?.linkedin,
            twitter: data.twitter ?? user.socialLinks?.twitter,
        };

        user.profileCompleted = true;
        await user.save();

        return { success: true, message: "Profile completed successfully", userId: user._id };
    } catch (error) {
        console.error(error);
        return { success: false, message: "Error while completing profile" };
    }
};


const login = async (body) => {
    try {
        console.log("Login request:", body);

        // 1. Check if user exists
        const isExist = await isUserExist(body.email);
        if (!isExist) {
            return { success: false, message: "User not found. Please register first." };
        }

        // 2. Generate OTP
        let otp = generateOTP().toString();

        // 3. Send OTP via Email
        const emailSent = await sendEmail(
            body.email, // use body.email
            "Your OTP for login",
            `Your OTP is: ${otp}`
        );
        if (!emailSent) {
            return { success: false, message: "Failed to send OTP email" };
        }

        // 4. Hash OTP
        const hashedOtp = await bcrypt.hash(otp, 10);

        // 5. Save OTP and token to user
        const user = await User.findOne({ email: body.email });
        user.otp = hashedOtp;
        user.token = body.token;  // take token from body
        user.isVerified = false;  // mark unverified until OTP is confirmed
        await user.save();

        return { success: true, message: "OTP sent successfully. Please verify.", userId: user._id };
    } catch (err) {
        console.error("Login error:", err);
        return { success: false, message: "Error during login" };
    }
};

    


const getProfile = async (userId) => {
  try {
    const user = await User.findById(userId).select("-password -otp -token");

    if (!user) {
      throw new Error("User not found");
    }

    const posts = await Post.find({ user: userId })
      .sort({ createdAt: -1 })
      .populate("author", "name email");

    return {
      user,
      posts,
    };
  } catch (error) {
    console.error("Error while getting user profile with posts from the DB:", error.message);
    throw error;
  }
};




module.exports = { getUserProfile };



module.exports = {
    createUserModel,
    verifyOtp,
    setUserRole,
    fillRoleDetails,
    completeProfile,
    login,
    verifyToken,
    getProfile,
};

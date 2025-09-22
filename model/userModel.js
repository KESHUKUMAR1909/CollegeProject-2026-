const mongoose = require("mongoose");

// ================== STUDENT SCHEMA ==================
const studentSchema = new mongoose.Schema({
    university: { type: String },
    course: { type: String },
    startYear: { type: Number },
    endYear: { type: Number },
});

// ================== COMPANY SCHEMA ==================
const companySchema = new mongoose.Schema({
    companyName: { type: String },
    industry: { type: String },
    employeesCount: Number,
    website: String,
});

// ================== PROFESSIONAL SCHEMA ==================
const professionalSchema = new mongoose.Schema({
    jobTitle: { type: String },
    company: String,
    experience: { type: Number },
    skills: [String],
});

// ================== USER SCHEMA ==================
const userSchema = new mongoose.Schema(
    {
        // Common Fields
        name: { type: String, required: [true, "Please Enter Your Name"] },
        email: {
            type: String,
            unique: true,
            required: [true, "Please Enter Your Valid Email"],
        },
        mobile: {
            type: String,
            unique: true,
            required: [true, "Please Enter Your Valid Mobile"],
        },

        otp: { type: String },

        role: {
            type: String,
            enum: ["Student", "Company", "Working Professional"],
        },

        // Role-specific fields
        student: studentSchema,
        company: companySchema,
        professional: professionalSchema,



        // More Details (Final Step)
        profileImage: { type: String }, // URL of profile image
        bannerImage: { type: String },  // URL of banner/cover image
        bio: { type: String, maxlength: 500 }, // Short description
        location: { type: String }, // City, Country
        website: { type: String },  // Personal/portfolio site
        socialLinks: {
            github: String,
            linkedin: String,
            twitter: String,
        },
        token:{
            type:String
        },


        // Profile completion flag
        profileCompleted: {
            type: Boolean,
            default: false,
        },

        // TTL field → auto delete if not completed in 5 min
        expireAt: {
            type: Date,
            default: () => new Date(Date.now() + 5 * 60 * 1000), // 5 minutes
            index: { expireAfterSeconds: 0 }, // TTL index
        },

        // Networking
        followers: [{ type: mongoose.Schema.Types.ObjectId, ref: "User" }],
        following: [{ type: mongoose.Schema.Types.ObjectId, ref: "User" }],
    },
    { timestamps: true }
);

// Pre-save middleware to disable TTL when profile is completed
userSchema.pre("save", function (next) {
    if (this.profileCompleted) {
        this.expireAt = undefined; // disable TTL once completed
    } else {
        this.expireAt = new Date(Date.now() + 5 * 60 * 1000); // reset 5 min countdown
    }
    next();
});

module.exports = mongoose.model("User", userSchema);

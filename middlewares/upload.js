// backend/middlewares/upload.js
const multer = require("multer");
const { CloudinaryStorage } = require("multer-storage-cloudinary");
const cloudinary = require("cloudinary").v2;

// 🔹 Configure Cloudinary
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

// 🔹 Configure storage
const storage = new CloudinaryStorage({
  cloudinary: cloudinary,
  params: async (req, file) => {
    return {
      folder: "user_uploads", // change to your folder name
      resource_type: "auto", // allows images, pdf, videos etc.
      public_id: Date.now() + "-" + file.originalname.split(".")[0],
    };
  },
});

// 🔹 Create multer upload instance
const upload = multer({ storage });

module.exports = upload;

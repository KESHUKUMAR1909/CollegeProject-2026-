const express = require('express');
const router = express.Router();
const userController = require('../controller/userController');
const upload = require('../middlewares/upload'); // Multer + Cloudinary middleware

// Multi-step registration
router.post('/create', userController.registerFirst);
router.post('/create/step2', userController.registerSecond);
router.post('/create/step3', userController.registerThird); // fixed typo
router.post('/create/step4', userController.registerFourth);

// Final step → Upload 2 files (profileImage + bannerImage)
router.post(
  '/create/final',
  upload.fields([
    { name: "profileImage", maxCount: 1 },
    { name: "bannerImage", maxCount: 1 }
  ]),
  userController.registerFinal
);


router.post(
  '/login',
  userController.login
)

module.exports = router;

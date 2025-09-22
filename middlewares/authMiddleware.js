const userRepo = require('../repository/userRepo.js');

const authMiddleware = async (req, res, next) => {
  try {
    const { token, email } = req.body;
    console.log(token, email);

    // Assuming verifyToken returns { success: true, data: userData } or { success: false, message }
    const user = await userRepo.verifyToken(email, token);

    if (!user.success) {
      return res.status(400).json(user);
    }

    // Attach user data to request object
    req.user = user.data; // or just user depending on your repo return
    next(); // pass control to next middleware/controller
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Internal Server Error" });
  }
};

module.exports = authMiddleware;

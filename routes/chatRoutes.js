const express = require("express");
const { getUserChats } = require("../controllers/chatController");

const router = express.Router();

// Get all chats for a user
router.get("/:userId", getUserChats);

module.exports = router;

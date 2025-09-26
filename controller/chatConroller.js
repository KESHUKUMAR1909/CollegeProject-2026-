const Chat = require("../models/Chat");

// Save chat message (backup)
exports.saveChat = async ({ sender, receiver, message, roomId }) => {
  try {
    const chat = new Chat({
      sender,
      receiver,
      message,
      roomId: roomId || null,
    });
    await chat.save();
    return chat;
  } catch (error) {
    console.error("❌ Error saving chat:", error);
    throw error;
  }
};

// Fetch chat history for a user
exports.getUserChats = async (req, res) => {
  try {
    const userId = req.params.userId;
    const chats = await Chat.find({
      $or: [{ sender: userId }, { receiver: userId }],
    })
      .populate("sender", "username")
      .populate("receiver", "username")
      .sort({ createdAt: -1 });

    res.json(chats);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch chats" });
  }
};

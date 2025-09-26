// ================== Dependencies ==================
const express = require("express");
const dotenv = require("dotenv");
const { createServer } = require("node:http");
const { Server } = require("socket.io");
const connectDB = require("./utils/connectDB");
const { saveChat } = require("./controllers/chatController");

// ================== Config ==================
dotenv.config();
const MONGO_URL = process.env.MONGO_URL;
const PORT = process.env.PORT || 5000;

// ================== Express App ==================
const app = express();
const server = createServer(app);

// ================== Middlewares ==================
app.use(express.json());

// ================== Routes ==================
const userRoutes = require("./routes/userRoutes");
const chatRoutes = require("./routes/chatRoutes");
const postRoutes = require("./routes/postRoutes");
const followRoutes = require("./routes/followRoutes");
const jobRoutes = require("./routes/jobRoutes");
const appRoutes = require("./routes/appRoutes");

app.use("/user", userRoutes);
app.use("/chat", chatRoutes);
app.use("/post", postRoutes);
app.use("/follow", followRoutes);
app.use("/job", jobRoutes);
app.use("/app", appRoutes);

// ================== Test Route ==================
app.get("/ping", (req, res) => {
  res.send("Express setup successfully 🚀");
});

// ================== Database Connection ==================
connectDB(MONGO_URL);

// ================== Socket.IO ==================
const io = new Server(server, {
  cors: {
    origin: "*",
    methods: ["GET", "POST"],
  },
});

const users = new Map(); // userId -> socketId

io.on("connection", (socket) => {
  console.log("⚡ User connected:", socket.id);

  // ================== Register + Join Room ==================
  socket.on("register-and-join", ({ userId, roomId }) => {
    // Map userId -> socket.id
    users.set(userId, socket.id);
    console.log(`✅ User ${userId} registered with socket ${socket.id}`);

    // Join room if roomId provided
    if (roomId) {
      socket.join(roomId);
      console.log(`👥 User ${userId} joined room: ${roomId}`);
    }
  });

  // ================== Chat Message ==================
  socket.on("chat-message", async ({ to, from, message, roomId }) => {
    console.log(`📨 ${from} -> ${to || "room"} (${roomId || "no room"}): ${message}`);

    // Save chat to DB (backup)
    try {
      const chat = await saveChat({ sender: from, receiver: to, message, roomId });
      console.log("💾 Chat saved:", chat._id);
    } catch (error) {
      console.error("❌ Chat not saved:", error.message);
    }

    // Broadcast message
    if (roomId) {
      io.to(roomId).emit("chat-message", { from, message });
    } else {
      const recipientSocket = users.get(to);
      if (recipientSocket) {
        io.to(recipientSocket).emit("chat-message", { from, message });
      }
    }
  });

  // ================== Disconnect ==================
  socket.on("disconnect", () => {
    console.log("❌ User disconnected:", socket.id);
    for (let [userId, socketId] of users.entries()) {
      if (socketId === socket.id) {
        users.delete(userId);
        break;
      }
    }
  });
});

// ================== Start Server ==================
server.listen(PORT, () => {
  console.log(`🚀 Server started on PORT ${PORT}`);
});

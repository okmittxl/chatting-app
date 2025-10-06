const express = require('express');
const http = require('http');
const socketIo = require('socket.io');
const cors = require('cors');
const authRoutes = require('./routes/auth');
const { authenticateToken } = require('./middleware/auth');
const config = require('./config');

const app = express();
const server = http.createServer(app);
const io = socketIo(server, {
  cors: {
    origin: [
      "http://localhost:3000",
      "https://client-8h9pyajy7-okmittxls-projects.vercel.app",
      "https://*.vercel.app",
      "https://*.onrender.com"
    ],
    methods: ["GET", "POST"],
    credentials: true
  }
});

// Middleware
app.use(cors({
  origin: [
    "http://localhost:3000",
    "https://client-8h9pyajy7-okmittxls-projects.vercel.app",
    "https://*.vercel.app",
    "https://*.onrender.com"
  ],
  credentials: true
}));
app.use(express.json());

// Routes
app.use('/api/auth', authRoutes);

// In-memory storage for messages and online users
const messages = [];
const onlineUsers = new Map();

// Socket.io connection handling
io.on('connection', (socket) => {
  console.log('User connected:', socket.id);

  // Handle user joining
  socket.on('join', (userData) => {
    socket.userId = userData.id;
    socket.username = userData.username;
    onlineUsers.set(userData.id, {
      id: userData.id,
      username: userData.username,
      socketId: socket.id
    });
    
    // Notify all clients about new user online
    io.emit('userOnline', {
      id: userData.id,
      username: userData.username
    });

    // Send current online users to the new user
    socket.emit('onlineUsers', Array.from(onlineUsers.values()));

    // Send recent messages to the new user
    socket.emit('recentMessages', messages.slice(-50));
  });

  // Handle new message
  socket.on('sendMessage', (messageData) => {
    const message = {
      id: Date.now().toString(),
      senderId: socket.userId,
      senderName: socket.username,
      content: messageData.content,
      type: messageData.type || 'text',
      timestamp: new Date(),
      isRead: false
    };

    messages.push(message);
    
    // Broadcast message to all connected clients
    io.emit('newMessage', message);
  });

  // Handle typing indicators
  socket.on('typing', (data) => {
    socket.broadcast.emit('userTyping', {
      userId: socket.userId,
      username: socket.username,
      isTyping: data.isTyping
    });
  });

  // Handle user disconnect
  socket.on('disconnect', () => {
    console.log('User disconnected:', socket.id);
    
    if (socket.userId) {
      onlineUsers.delete(socket.userId);
      
      // Notify all clients about user going offline
      io.emit('userOffline', {
        id: socket.userId,
        username: socket.username
      });
    }
  });
});

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', timestamp: new Date() });
});

// Start server
const PORT = config.PORT;
server.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
  console.log(`📡 Socket.io server ready for connections`);
});

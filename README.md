# 💬 Real-Time Chatting App

A modern, full-stack real-time chatting application built with React, Node.js, Express, and Socket.io.

## ✨ Features

- **Real-time messaging** with Socket.io
- **User authentication** (register/login)
- **Online user status** and indicators
- **Typing indicators** for live feedback
- **Modern, responsive UI** with beautiful gradients
- **Message history** and persistence
- **Connection status** indicators
- **Mobile-friendly** design

## 🚀 Quick Start

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation & Setup

1. **Install all dependencies:**
   ```bash
   npm run install-all
   ```

2. **Start development servers:**
   ```bash
   npm run dev
   ```

   This will start both the backend server (port 5000) and frontend client (port 3000) simultaneously.

3. **Open your browser:**
   Navigate to `http://localhost:3000`

### Manual Setup (Alternative)

If you prefer to run servers separately:

**Backend Server:**
```bash
cd server
npm install
npm run dev
```

**Frontend Client:**
```bash
cd client
npm install
npm start
```

## 🏗️ Project Structure

```
chatting-app/
├── client/                 # React frontend
│   ├── public/
│   ├── src/
│   │   ├── components/     # React components
│   │   ├── contexts/       # React contexts
│   │   └── ...
│   └── package.json
├── server/                 # Node.js backend
│   ├── models/            # Data models
│   ├── routes/            # API routes
│   ├── middleware/        # Express middleware
│   └── server.js          # Main server file
└── package.json           # Root package.json
```

## 🛠️ Tech Stack

### Frontend
- **React 18** - UI framework
- **React Router** - Client-side routing
- **Socket.io Client** - Real-time communication
- **Axios** - HTTP client
- **Lucide React** - Beautiful icons
- **CSS3** - Modern styling with gradients and animations

### Backend
- **Node.js** - Runtime environment
- **Express** - Web framework
- **Socket.io** - Real-time communication
- **JWT** - Authentication
- **bcryptjs** - Password hashing
- **CORS** - Cross-origin resource sharing

## 📱 Features in Detail

### Authentication
- Secure user registration and login
- JWT-based authentication
- Password hashing with bcryptjs
- Protected routes

### Real-time Chat
- Instant message delivery
- Online/offline user status
- Typing indicators
- Message history
- Connection status monitoring

### UI/UX
- Modern gradient design
- Responsive layout
- Smooth animations
- Intuitive user interface
- Mobile-friendly

## 🔧 Configuration

### Environment Variables
The server uses the following configuration (in `server/config.js`):
- `PORT` - Server port (default: 5000)
- `JWT_SECRET` - JWT signing secret
- `NODE_ENV` - Environment mode

### CORS Settings
The server is configured to accept connections from `http://localhost:3000` (React dev server).

## 🚀 Deployment

### Production Build
```bash
npm run build
```

### Start Production Server
```bash
npm start
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🎯 Future Enhancements

- [ ] File/image sharing
- [ ] Private messaging
- [ ] Message reactions
- [ ] User profiles
- [ ] Chat rooms/channels
- [ ] Message search
- [ ] Push notifications
- [ ] Database integration (MongoDB/PostgreSQL)

---

**Happy Chatting! 💬✨**

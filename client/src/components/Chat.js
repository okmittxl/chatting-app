import React, { useState, useEffect, useRef } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { io } from 'socket.io-client';
import { 
  Send, 
  LogOut, 
  Users, 
  MessageCircle, 
  Wifi, 
  WifiOff,
  MoreVertical,
  Smile
} from 'lucide-react';
import './Chat.css';

const Chat = () => {
  const { user, logout } = useAuth();
  const [socket, setSocket] = useState(null);
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState('');
  const [onlineUsers, setOnlineUsers] = useState([]);
  const [typingUsers, setTypingUsers] = useState([]);
  const [isConnected, setIsConnected] = useState(false);
  const [showUsers, setShowUsers] = useState(false);
  const messagesEndRef = useRef(null);
  const typingTimeoutRef = useRef(null);

  useEffect(() => {
    const socketUrl = process.env.REACT_APP_SOCKET_URL || 'http://localhost:5000';
    const newSocket = io(socketUrl);
    setSocket(newSocket);

    newSocket.on('connect', () => {
      setIsConnected(true);
      newSocket.emit('join', user);
    });

    newSocket.on('disconnect', () => {
      setIsConnected(false);
    });

    newSocket.on('newMessage', (message) => {
      setMessages(prev => [...prev, message]);
    });

    newSocket.on('recentMessages', (recentMessages) => {
      setMessages(recentMessages);
    });

    newSocket.on('onlineUsers', (users) => {
      setOnlineUsers(users);
    });

    newSocket.on('userOnline', (user) => {
      setOnlineUsers(prev => [...prev, user]);
    });

    newSocket.on('userOffline', (user) => {
      setOnlineUsers(prev => prev.filter(u => u.id !== user.id));
    });

    newSocket.on('userTyping', (data) => {
      if (data.isTyping) {
        setTypingUsers(prev => {
          const filtered = prev.filter(u => u.userId !== data.userId);
          return [...filtered, { userId: data.userId, username: data.username }];
        });
      } else {
        setTypingUsers(prev => prev.filter(u => u.userId !== data.userId));
      }
    });

    return () => {
      newSocket.close();
    };
  }, [user]);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (newMessage.trim() && socket) {
      socket.emit('sendMessage', {
        content: newMessage.trim(),
        type: 'text'
      });
      setNewMessage('');
    }
  };

  const handleTyping = (e) => {
    setNewMessage(e.target.value);
    
    if (socket) {
      socket.emit('typing', { isTyping: true });
      
      if (typingTimeoutRef.current) {
        clearTimeout(typingTimeoutRef.current);
      }
      
      typingTimeoutRef.current = setTimeout(() => {
        socket.emit('typing', { isTyping: false });
      }, 1000);
    }
  };

  const formatTime = (timestamp) => {
    return new Date(timestamp).toLocaleTimeString([], { 
      hour: '2-digit', 
      minute: '2-digit' 
    });
  };

  const handleLogout = () => {
    logout();
  };

  return (
    <div className="chat-container">
      {/* Header */}
      <div className="chat-header">
        <div className="header-left">
          <div className="connection-status">
            {isConnected ? (
              <Wifi className="status-icon connected" />
            ) : (
              <WifiOff className="status-icon disconnected" />
            )}
          </div>
          <div className="header-info">
            <h1>Chat Room</h1>
            <p>{onlineUsers.length} online</p>
          </div>
        </div>
        
        <div className="header-right">
          <button 
            className="users-btn"
            onClick={() => setShowUsers(!showUsers)}
            title="Online Users"
          >
            <Users />
          </button>
          <button 
            className="logout-btn"
            onClick={handleLogout}
            title="Logout"
          >
            <LogOut />
          </button>
        </div>
      </div>

      <div className="chat-content">
        {/* Online Users Sidebar */}
        {showUsers && (
          <div className="users-sidebar">
            <div className="sidebar-header">
              <h3>Online Users</h3>
              <button 
                className="close-btn"
                onClick={() => setShowUsers(false)}
              >
                ×
              </button>
            </div>
            <div className="users-list">
              {onlineUsers.map(user => (
                <div key={user.id} className="user-item">
                  <div className="user-avatar">
                    {user.username.charAt(0).toUpperCase()}
                  </div>
                  <span className="user-name">{user.username}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Messages Area */}
        <div className="messages-container">
          <div className="messages-list">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`message ${
                  message.senderId === user.id ? 'own-message' : 'other-message'
                }`}
              >
                <div className="message-content">
                  <div className="message-header">
                    <span className="sender-name">
                      {message.senderId === user.id ? 'You' : message.senderName}
                    </span>
                    <span className="message-time">
                      {formatTime(message.timestamp)}
                    </span>
                  </div>
                  <div className="message-text">{message.content}</div>
                </div>
              </div>
            ))}
            
            {/* Typing Indicator */}
            {typingUsers.length > 0 && (
              <div className="typing-indicator">
                <div className="typing-dots">
                  <span></span>
                  <span></span>
                  <span></span>
                </div>
                <span className="typing-text">
                  {typingUsers.map(u => u.username).join(', ')} 
                  {typingUsers.length === 1 ? ' is' : ' are'} typing...
                </span>
              </div>
            )}
            
            <div ref={messagesEndRef} />
          </div>

          {/* Message Input */}
          <form className="message-input-form" onSubmit={handleSendMessage}>
            <div className="input-container">
              <input
                type="text"
                value={newMessage}
                onChange={handleTyping}
                placeholder="Type a message..."
                className="message-input"
                disabled={!isConnected}
              />
              <button
                type="submit"
                className="send-btn"
                disabled={!newMessage.trim() || !isConnected}
              >
                <Send />
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Chat;

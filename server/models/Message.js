const { v4: uuidv4 } = require('uuid');

class Message {
  constructor(senderId, content, type = 'text') {
    this.id = uuidv4();
    this.senderId = senderId;
    this.content = content;
    this.type = type; // 'text', 'image', 'file', etc.
    this.timestamp = new Date();
    this.isRead = false;
  }

  static create(senderId, content, type = 'text') {
    return new Message(senderId, content, type);
  }

  toJSON() {
    return {
      id: this.id,
      senderId: this.senderId,
      content: this.content,
      type: this.type,
      timestamp: this.timestamp,
      isRead: this.isRead
    };
  }
}

module.exports = Message;

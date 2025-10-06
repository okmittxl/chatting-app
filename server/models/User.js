const { v4: uuidv4 } = require('uuid');
const bcrypt = require('bcryptjs');

class User {
  constructor(username, email, password) {
    this.id = uuidv4();
    this.username = username;
    this.email = email;
    this.password = bcrypt.hashSync(password, 10);
    this.isOnline = false;
    this.lastSeen = new Date();
    this.createdAt = new Date();
  }

  static async create(username, email, password) {
    return new User(username, email, password);
  }

  async validatePassword(password) {
    return bcrypt.compareSync(password, this.password);
  }

  toJSON() {
    return {
      id: this.id,
      username: this.username,
      email: this.email,
      isOnline: this.isOnline,
      lastSeen: this.lastSeen,
      createdAt: this.createdAt
    };
  }
}

module.exports = User;

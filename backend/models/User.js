const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  username: { type: String, required: true, unique: true },
  nickname: { type: String, default: '匿名同学' },
  password: { type: String, required: true },
  avatar: { type: String },
  major: { type: String, default: 'cs' },
  favorites: [{ type: String }],
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('User', userSchema);

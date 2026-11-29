const mongoose = require('mongoose');

const chatMessageSchema = new mongoose.Schema({
  content: { type: String },
  author: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  courseId: { type: String, required: true },
  major: { type: String, default: 'cs' },
  files: [{
    name: String,
    dataUrl: String,
    type: String
  }],
  quote: {
    text: String,
    nickname: String
  },
  likes: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
  deletedFor: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('ChatMessage', chatMessageSchema);
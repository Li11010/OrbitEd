const mongoose = require('mongoose');

const courseSchema = new mongoose.Schema({
  id: { type: String, required: true, unique: true },
  name: { type: String, required: true },
  semester: { type: String, required: true },
  category: { type: String, required: true },
  major: { type: String, default: 'cs' },
  description: { type: String },
  tags: [{ type: String }]
});

module.exports = mongoose.model('Course', courseSchema);

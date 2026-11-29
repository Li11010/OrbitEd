const mongoose = require('mongoose');

const majorSchema = new mongoose.Schema({
  id: { type: String, required: true, unique: true },
  name: { type: String, required: true },
  icon: { type: String },
  available: { type: Boolean, default: true }
});

module.exports = mongoose.model('Major', majorSchema);

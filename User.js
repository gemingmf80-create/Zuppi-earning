const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  phone: { type: String, unique: true },
  name: String,
  userCode: String,
  refCode: String,
  wallet: { type: Number, default: 0 },
  referrals: [],
  referralCount: { type: Number, default: 0 },
  referralCompleted: { type: Boolean, default: false },
});

module.exports = mongoose.model('User', userSchema);
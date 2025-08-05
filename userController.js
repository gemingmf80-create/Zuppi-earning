const User = require("../models/User");
const jwt = require("jsonwebtoken");

const registerUser = async (req, res) => {
  try {
    const { phone, name, refCode } = req.body;
    let user = await User.findOne({ phone });
    if (user) return res.status(400).json({ message: "User exists" });

    const newUser = new User({
      phone,
      name,
      refCode,
      userCode: "ZUP" + Math.floor(100000 + Math.random() * 900000),
      wallet: 0,
      referrals: [],
    });

    await newUser.save();
    const token = jwt.sign({ id: newUser._id }, process.env.JWT_SECRET);
    res.json({ token, user: newUser });
  } catch (err) {
    res.status(500).json({ message: "Registration failed" });
  }
};

const loginUser = async (req, res) => {
  try {
    const { phone } = req.body;
    const user = await User.findOne({ phone });
    if (!user) return res.status(400).json({ message: "User not found" });

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET);
    res.json({ token, user });
  } catch (err) {
    res.status(500).json({ message: "Login failed" });
  }
};

const getUserProfile = async (req, res) => {
  try {
    const user = await User.findById(req.params.userId);
    if (!user) return res.status(404).json({ message: "User not found" });
    res.json(user);
  } catch (err) {
    res.status(500).json({ message: "Error fetching user" });
  }
};

const updateWalletBalance = async (req, res) => {
  try {
    const { userId } = req.params;
    const { amount } = req.body;
    const user = await User.findById(userId);
    if (!user) return res.status(404).json({ message: "User not found" });

    user.wallet += amount;
    await user.save();
    res.json(user);
  } catch (err) {
    res.status(500).json({ message: "Wallet update failed" });
  }
};

const getReferralCount = async (req, res) => {
  try {
    const refCode = req.params.refCode;
    const count = await User.countDocuments({ refCode });
    res.json({ count });
  } catch (err) {
    res.status(500).json({ message: "Error fetching referrals" });
  }
};

module.exports = {
  registerUser,
  loginUser,
  getUserProfile,
  updateWalletBalance,
  getReferralCount,
};
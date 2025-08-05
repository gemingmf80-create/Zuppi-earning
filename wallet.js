const express = require('express');
const router = express.Router();
const User = require('../models/User');

router.post('/add', async (req, res) => {
  const { userId, amount } = req.body;
  try {
    const user = await User.findById(userId);
    if (!user) return res.status(404).json({ message: 'User not found' });

    user.wallet += amount;
    await user.save();
    res.status(200).json({ message: 'Amount added', wallet: user.wallet });
  } catch (error) {
    res.status(500).json({ message: 'Failed to add amount' });
  }
});

module.exports = router;
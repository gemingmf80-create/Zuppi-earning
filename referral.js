const express = require('express');
const router = express.Router();
const Referral = require('../models/Referral');
const User = require('../models/User');

router.post('/complete', async (req, res) => {
  try {
    const { referredBy, userId } = req.body;

    const user = await User.findById(userId);
    if (!user || user.referralCompleted) {
      return res.status(400).json({ message: 'Invalid or already completed referral' });
    }

    const referral = new Referral({ referredBy, referredUser: userId });
    await referral.save();

    user.referralCompleted = true;
    await user.save();

    const referrer = await User.findById(referredBy);
    if (referrer) {
      referrer.referralCount += 1;
      await referrer.save();
    }

    res.status(200).json({ message: 'Referral recorded successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Referral failed' });
  }
});

module.exports = router;
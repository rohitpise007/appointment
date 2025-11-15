const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const User = require('../models/User');

// list doctors (public)
router.get('/', async (req, res) => {
  try {
    const doctors = await User.find({ role: 'doctor' }).select('-password');
    res.json(doctors);
  } catch (err) {
    res.status(500).send('Server error');
  }
});

// doctor updates own profile
router.put('/me', auth, async (req, res) => {
  try {
    const { specialization, bio, name } = req.body;
    const user = await User.findById(req.user.id);
    if (!user || user.role !== 'doctor') return res.status(403).json({ msg: 'Forbidden' });
    user.specialization = specialization || user.specialization;
    user.bio = bio || user.bio;
    user.name = name || user.name;
    await user.save();
    res.json(user);
  } catch (err) {
    res.status(500).send('Server error');
  }
});

module.exports = router;

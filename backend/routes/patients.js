const express = require('express');
const auth = require('../middleware/auth');
const role = require('../middleware/role');
const User = require('../models/User');
const router = express.Router();

// Patient profile (get, update)
router.get('/me', auth, role('patient'), async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select('-password');
    res.json(user);
  } catch (err) {
    console.error(err);
    res.status(500).send('Server error');
  }
});

router.put('/me', auth, role('patient'), async (req, res) => {
  try {
    const updates = req.body;
    const user = await User.findByIdAndUpdate(req.user.id, updates, { new: true }).select('-password');
    res.json(user);
  } catch (err) {
    console.error(err);
    res.status(500).send('Server error');
  }
});

module.exports = router;

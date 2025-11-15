const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const Appointment = require('../models/Appointment');
const User = require('../models/User');

// patient creates appointment
router.post('/', auth, async (req, res) => {
  try {
    const { doctorId, date, reason } = req.body;
    const patientId = req.user.id;
    const doctor = await User.findById(doctorId);
    if (!doctor || doctor.role !== 'doctor') return res.status(400).json({ msg: 'Invalid doctor' });

    const appt = new Appointment({ patient: patientId, doctor: doctorId, date, reason });
    await appt.save();
    res.json(appt);
  } catch (err) {
    res.status(500).send('Server error');
  }
});

// list user's appointments
router.get('/mine', auth, async (req, res) => {
  try {
    const userId = req.user.id;
    const appts = await Appointment.find({ $or: [{ patient: userId }, { doctor: userId }] })
      .populate('patient', 'name email')
      .populate('doctor', 'name specialization email')
      .sort('-date');
    res.json(appts);
  } catch (err) {
    res.status(500).send('Server error');
  }
});

// doctor changes status
router.put('/:id/status', auth, async (req, res) => {
  try {
    const appt = await Appointment.findById(req.params.id);
    if (!appt) return res.status(404).json({ msg: 'Not found' });
    if (req.user.id !== String(appt.doctor)) return res.status(403).json({ msg: 'Forbidden' });
    appt.status = req.body.status || appt.status;
    await appt.save();
    res.json(appt);
  } catch (err) {
    res.status(500).send('Server error');
  }
});

module.exports = router;

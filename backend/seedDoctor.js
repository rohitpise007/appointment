require('dotenv').config();
const mongoose = require('mongoose');
const User = require('./models/User');
const bcrypt = require('bcrypt');

(async ()=>{
  try {
    await mongoose.connect(process.env.MONGO_URI);
    const existing = await User.findOne({ email: 'doc@test.com' });
    if (existing) {
      console.log('Doctor exists:', existing.email);
      process.exit(0);
    }
    const hashed = await bcrypt.hash('doctorpass', 10);
    const doc = new User({ name:'Dr. Test', email:'doc@test.com', password: hashed, role:'doctor' });
    await doc.save();
    console.log('Doctor created', doc.email);
    process.exit(0);
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
})();

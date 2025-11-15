require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');
const path = require('path');
require('dotenv').config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Connect DB
const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/medapp';
connectDB(MONGO_URI);

// API routes first
app.use('/api/auth', require('./routes/auth'));
app.use('/api/patients', require('./routes/patients'));

// Serve frontend
const frontendPath = path.join(__dirname, '../frontend/dist'); // <- must be correct
app.use(express.static(frontendPath));

// React Router fallback
app.get(/.*/, (req, res) => {
  res.sendFile(path.join(frontendPath, 'index.html'));
});
app.use(express.static(frontendPath));
app.get('/api/health', (req, res) => res.json({ ok: true }));

// Start server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));

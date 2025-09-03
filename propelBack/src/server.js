// server.js
const express = require('express');
const cors = require('cors');
const validator = require('validator');
const { Pool } = require('pg');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// PostgreSQL connection
const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: process.env.NODE_ENV === 'production' ? { rejectUnauthorized: false } : false
});

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Validation middleware
const validateContactForm = (req, res, next) => {
  const { name, email, subject, message, phone } = req.body;
  const errors = [];

  if (!name || name.trim().length < 2) errors.push('Name must be at least 2 characters long');
  if (!email || !validator.isEmail(email)) errors.push('Please provide a valid email address');
  if (!subject || subject.trim().length < 3) errors.push('Subject must be at least 3 characters long');
  if (!message || message.trim().length < 10) errors.push('Message must be at least 10 characters long');
  if (phone && !validator.isMobilePhone(phone, 'any')) errors.push('Please provide a valid phone number');

  if (!errors.length) {
    req.body.name = validator.escape(name.trim());
    req.body.email = validator.normalizeEmail(email);
    req.body.subject = validator.escape(subject.trim());
    req.body.message = validator.escape(message.trim());
    if (phone) req.body.phone = validator.escape(phone.trim());
  }

  if (errors.length) {
    return res.status(400).json({ success: false, errors });
  }

  next();
};

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

// Main contact form endpoint
app.post('/api/contact', validateContactForm, async (req, res) => {
  const { name, email, subject, message, phone } = req.body;

  try {
    // Insert into PostgreSQL
    const result = await pool.query(
      `INSERT INTO submissions (name, email, subject, message, phone, created_at)
       VALUES ($1, $2, $3, $4, $5, NOW()) RETURNING id`,
      [name, email, subject, message, phone || null]
    );

    console.log(`✅ Submission stored with id ${result.rows[0].id}`);

    res.status(200).json({
      success: true,
      message: 'Your message has been received successfully!'
    });
  } catch (err) {
    console.error('❌ Database error:', err);
    res.status(500).json({
      success: false,
      message: 'Failed to save submission'
    });
  }
});


// 👇 add this route before 404 handler
app.get("/api/submissions", async (req, res) => {
  try {
    const result = await pool.query(
      "SELECT id, name, email, subject, message, phone, created_at FROM submissions ORDER BY created_at DESC"
    );
    res.json({ success: true, submissions: result.rows });
  } catch (err) {
    console.error("❌ Error fetching submissions:", err);
    res.status(500).json({ success: false, message: "Failed to fetch submissions" });
  }
});



// 404 handler
app.use((req, res) => {
  res.status(404).json({ success: false, message: 'Endpoint not found' });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error('Error:', err.stack);
  res.status(500).json({ success: false, message: 'Internal server error' });
});

// Start server
app.listen(PORT, () => {
  console.log(`✅ Server is running on port ${PORT}`);
  console.log(`📝 Contact form submissions will be stored in PostgreSQL`);
});

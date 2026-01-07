const express = require('express');
const path = require('path');
const { Pool } = require('pg');
const bodyParser = require('body-parser');
const cors = require('cors');

const app = express();
const port = 5000;

// ✅ Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(express.static(path.join(__dirname, 'public')));

// ✅ PostgreSQL Connection
const pool = new Pool({
  user: 'postgres',
  host: 'localhost',
  database: 'epatta',
  password: 'krishna123*',
  port: 5432,
});

// ✅ Default Route (Login Page)
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'login.html'));
});

// ✅ Home Page (After Login)
app.get('/home', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// ✅ Login API
app.post('/api/login', async (req, res) => {
  try {
    const { username, password } = req.body;

    if (!username || !password) {
      return res.status(400).json({ error: 'Username and password required' });
    }

    const query = 'SELECT * FROM users WHERE username = $1 AND password = $2';
    const result = await pool.query(query, [username, password]);

    if (result.rows.length === 0) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    res.json({ message: '✅ Login successful' });
  } catch (err) {
    console.error('Login Error:', err);
    res.status(500).json({ error: 'Server error during login' });
  }
});


// ✅ Add New Land Record
app.post('/api/land', async (req, res) => {
  try {
    const { owner_name, patta_no, district, village, survey_no, geometry } = req.body;

    if (!owner_name || !patta_no || !district || !village || !survey_no || !geometry) {
      return res.status(400).json({ error: 'All fields are required' });
    }

    const query = `
      INSERT INTO land_records3 (owner_name, patta_no, district, village, survey_no, geometry)
      VALUES ($1, $2, $3, $4, $5, $6)
      RETURNING *;
    `;
    const values = [owner_name, patta_no, district, village, survey_no, geometry];
    const result = await pool.query(query, values);

    res.json({ message: '✅ Land record added successfully', land: result.rows[0] });
  } catch (err) {
    console.error('❌ Error adding land record:', err);
    res.status(500).json({ error: 'Server error adding land record' });
  }
});


// ✅ Get Land Details by Survey Number
app.get('/api/land/:survey_no', async (req, res) => {
  const { survey_no } = req.params;
  console.log('Searching for survey_no:', survey_no);

  try {
    const result = await pool.query(
      'SELECT * FROM land_records3 WHERE survey_no = $1',
      [survey_no]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ message: 'No land record found' });
    }

    res.json(result.rows[0]);
  } catch (error) {
    console.error('Database error:', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});



// ✅ Start Server
app.listen(port, () => {
  console.log(`🚀 Server running at: http://localhost:${port}`);
});

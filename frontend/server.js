// frontend/server.js
const express = require('express');
const bodyParser = require('body-parser');
const mysql = require('mysql2/promise');

const app = express();
app.use(bodyParser.json());
app.use(express.static('public'));

const DB_HOST = process.env.DB_HOST || 'db';
const DB_USER = process.env.DB_USER || 'root';
const DB_PASSWORD = process.env.DB_PASSWORD || 'rootpassword';
const DB_NAME = process.env.DB_NAME || 'contactsdb';
const DB_PORT = process.env.DB_PORT || 3306;

async function getConnection() {
  return mysql.createConnection({
    host: DB_HOST,
    user: DB_USER,
    password: DB_PASSWORD,
    database: DB_NAME,
    port: DB_PORT
  });
}

app.get('/api/contacts', async (req, res) => {
  try {
    const conn = await getConnection();
    const [rows] = await conn.query('SELECT id, name, email FROM contacts ORDER BY id DESC');
    await conn.end();
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'DB error' });
  }
});

app.post('/api/contacts', async (req, res) => {
  const { name, email } = req.body;
  if (!name || !email) return res.status(400).json({ error: 'missing fields' });
  try {
    const conn = await getConnection();
    const [result] = await conn.query('INSERT INTO contacts (name, email) VALUES (?, ?)', [name, email]);
    await conn.end();
    res.json({ id: result.insertId, name, email });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'DB error' });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Frontend server listening on port ${PORT}`);
});

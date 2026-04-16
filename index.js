const express = require('express');
const Database = require('better-sqlite3');

const app = express();
const db = new Database('app.db');

// Create and seed a sample table
db.exec(`
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    email TEXT NOT NULL,
    created_at TEXT DEFAULT (datetime('now'))
  )
`);

const existing = db.prepare('SELECT COUNT(*) as count FROM users').get();
if (existing.count === 0) {
  const insert = db.prepare('INSERT INTO users (name, email) VALUES (?, ?)');
  insert.run('Alice', 'alice@example.com');
  insert.run('Bob', 'bob@example.com');
  insert.run('Carol', 'carol@example.com');
}

// GET /users — return all rows
app.get('/users', (req, res) => {
  const users = db.prepare('SELECT * FROM users').all();
  res.json(users);
});

// GET /users/:id — return a single row
app.get('/users/:id', (req, res) => {
  const user = db.prepare('SELECT * FROM users WHERE id = ?').get(req.params.id);
  if (!user) return res.status(404).json({ error: 'Not found' });
  res.json(user);
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
  console.log(`  GET /users       — list all users`);
  console.log(`  GET /users/:id   — get user by id`);
});

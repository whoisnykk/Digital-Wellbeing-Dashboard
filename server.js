const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const cors = require('cors');
const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

// SQLite DB setup
const db = new sqlite3.Database('./wellbeing.db', (err) => {
  if (err) return console.error(err.message);
  console.log('Connected to SQLite database.');
});

db.run(`CREATE TABLE IF NOT EXISTS activity_logs (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  app_name TEXT,
  website TEXT,
  duration INTEGER,
  date TEXT
)`);

// API Endpoints
app.post('/api/log', (req, res) => {
  const { app_name, website, duration, date } = req.body;
  db.run(
    `INSERT INTO activity_logs (app_name, website, duration, date) VALUES (?, ?, ?, ?)`,
    [app_name, website, duration, date],
    function (err) {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ id: this.lastID });
    }
  );
});

app.get('/api/summary/daily', (req, res) => {
  db.all(
    `SELECT date, SUM(duration) as total_time FROM activity_logs GROUP BY date ORDER BY date DESC LIMIT 7`,
    [],
    (err, rows) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json(rows);
    }
  );
});

app.get('/api/summary/top', (req, res) => {
  db.all(
    `SELECT app_name, website, SUM(duration) as total_time FROM activity_logs GROUP BY app_name, website ORDER BY total_time DESC LIMIT 5`,
    [],
    (err, rows) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json(rows);
    }
  );
});

app.get('/api/summary/weekly', (req, res) => {
  db.all(
    `SELECT strftime('%W', date) as week, SUM(duration) as total_time FROM activity_logs GROUP BY week ORDER BY week DESC LIMIT 4`,
    [],
    (err, rows) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json(rows);
    }
  );
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

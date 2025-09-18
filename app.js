const express = require('express');
const cors = require('cors');
const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000; // ✅ Railway will inject PORT

// Middleware
app.use(cors());
app.use(express.json());

// Database path
const dbPath = path.join(__dirname, 'database', 'alerts.db');

// GET all alerts
app.get('/alerts', (req, res) => {
    const db = new sqlite3.Database(dbPath);
    db.all("SELECT * FROM alerts", [], (err, rows) => {
        if (err) {
            res.status(500).json({ error: err.message });
        } else {
            res.json(rows);
        }
        db.close();
    });
});

// Add new alert
app.post('/alerts', (req, res) => {
    const { title, description, date } = req.body;
    const db = new sqlite3.Database(dbPath);
    db.run(
        "INSERT INTO alerts (title, description, date) VALUES (?, ?, ?)",
        [title, description, date],
        function (err) {
            if (err) {
                res.status(500).json({ error: err.message });
            } else {
                res.json({ id: this.lastID, title, description, date });
            }
            db.close();
        }
    );
});

// Start server
app.listen(PORT, () => {
    console.log(`🚀 Server running at http://localhost:${PORT}`);
});

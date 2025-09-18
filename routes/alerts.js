const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const router = express.Router();
const dbPath = path.join(__dirname, '..', 'database', 'alerts.db');

// GET all alerts
router.get('/', (req, res) => {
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

// POST new alert
router.post('/', (req, res) => {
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

module.exports = router;

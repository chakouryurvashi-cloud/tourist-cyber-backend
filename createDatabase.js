const path = require('path');
const sqlite3 = require('sqlite3').verbose();

const dbPath = path.join(__dirname, 'database', 'alerts.db');
const db = new sqlite3.Database(dbPath);

db.serialize(() => {
    db.run(`CREATE TABLE IF NOT EXISTS alerts (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        title TEXT,
        description TEXT,
        date TEXT
    )`);

    db.run(`INSERT INTO alerts (title, description, date)
            VALUES ('Fake Wi-Fi hotspot', 'Be cautious using free Wi-Fi in Port Louis', '2025-09-17')`);
});

db.close(() => console.log('Database created successfully!'));

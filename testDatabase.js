const path = require('path');
const sqlite3 = require('sqlite3').verbose();

const dbPath = path.join(__dirname, 'database', 'alerts.db');
const db = new sqlite3.Database(dbPath);

db.all("SELECT * FROM alerts", [], (err, rows) => {
    if (err) {
        console.error("Error reading database:", err.message);
    } else {
        console.log("Alerts in database:");
        console.log(rows);
    }
    db.close();
});

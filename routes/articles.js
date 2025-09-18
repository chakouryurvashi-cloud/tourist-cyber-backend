const express = require('express');
const router = express.Router();

// Example static articles
const articles = [
    { id: 1, title: "Safe Wi-Fi Tips", content: "Always verify hotspots..." },
    { id: 2, title: "Avoid Phishing", content: "Check URLs before clicking..." }
];

router.get('/', (req, res) => res.json(articles));

module.exports = router;

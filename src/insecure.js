// Intentionally insecure JavaScript code for GhostOps testing

const express = require('express');
const app = express();

// Insecure: No input validation
app.post('/user', (req, res) => {
    const query = `SELECT * FROM users WHERE id = ${req.body.id}`;
    // SQL Injection vulnerability
    db.query(query, (err, result) => {
        res.send(result);
    });
});

// Insecure: Eval usage
app.get('/calc', (req, res) => {
    const result = eval(req.query.expression);
    res.json({ result });
});

// Insecure: Weak crypto
const crypto = require('crypto');
const weakHash = crypto.createHash('md5').update('password').digest('hex');

// Insecure: Hardcoded credentials
const dbConfig = {
    host: 'localhost',
    user: 'admin',
    password: 'password123',
    database: 'production'
};

// Insecure: No HTTPS enforcement
app.listen(3000, '0.0.0.0', () => {
    console.log('Server running on http://0.0.0.0:3000');
});

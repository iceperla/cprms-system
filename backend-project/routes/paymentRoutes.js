const express = require('express');
const router = express.Router();
const db = require('../config/db');

// CREATE payment
router.post('/', (req, res) => {
  const { record_id, amount, payment_date } = req.body;

  db.query(
    'INSERT INTO payments (record_id, amount, payment_date) VALUES (?, ?, ?)',
    [record_id, amount, payment_date],
    (err, result) => {
      if (err) return res.status(500).json(err);
      res.json({ message: 'Payment created successfully' });
    }
  );
});

// GET all payments
router.get('/', (req, res) => {
  db.query('SELECT * FROM payments', (err, results) => {
    if (err) return res.status(500).json(err);
    res.json(results);
  });
});

module.exports = router;
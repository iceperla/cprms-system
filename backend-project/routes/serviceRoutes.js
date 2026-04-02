const express = require('express');
const router = express.Router();
const db = require('../config/db');

// CREATE service
router.post('/', (req, res) => {
  const { service_name, price } = req.body;

  db.query(
    'INSERT INTO services (service_name, price) VALUES (?, ?)',
    [service_name, price],
    (err, result) => {
      if (err) return res.status(500).json(err);
      res.json({ message: 'Service added successfully' });
    }
  );
});

// GET all services
router.get('/', (req, res) => {
  db.query('SELECT * FROM services', (err, results) => {
    if (err) return res.status(500).json(err);
    res.json(results);
  });
});

module.exports = router;
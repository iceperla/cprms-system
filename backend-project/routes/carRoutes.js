const express = require('express');
const router = express.Router();
const db = require('../config/db');

// GET all cars
router.get('/', (req, res) => {
  db.query('SELECT * FROM cars', (err, results) => {
    if (err) return res.status(500).json(err);
    res.json(results);
  });
});

// ADD car
router.post('/', (req, res) => {
  const { name, model } = req.body;

  db.query(
    'INSERT INTO cars (name, model) VALUES (?, ?)',
    [name, model],
    (err, result) => {
      if (err) return res.status(500).json(err);
      res.json({ message: 'Car added successfully' });
    }
  );
});

module.exports = router;
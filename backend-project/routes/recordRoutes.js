const express = require('express');
const router = express.Router();
const db = require('../config/db');

// CREATE record
router.post('/', (req, res) => {
  const { car_id, service_id, date } = req.body;

  db.query(
    'INSERT INTO records (car_id, service_id, date) VALUES (?, ?, ?)',
    [car_id, service_id, date],
    (err, result) => {
      if (err) return res.status(500).json(err);
      res.json({ message: 'Record created successfully' });
    }
  );
});

// GET all records
router.get('/', (req, res) => {
  db.query('SELECT * FROM records', (err, results) => {
    if (err) return res.status(500).json(err);
    res.json(results);
  });
});

// UPDATE record
router.put('/:id', (req, res) => {
  const { id } = req.params;
  const { car_id, service_id, date } = req.body;

  db.query(
    'UPDATE records SET car_id=?, service_id=?, date=? WHERE id=?',
    [car_id, service_id, date, id],
    (err, result) => {
      if (err) return res.status(500).json(err);
      res.json({ message: 'Record updated successfully' });
    }
  );
});

// DELETE record
router.delete('/:id', (req, res) => {
  const { id } = req.params;

  db.query('DELETE FROM records WHERE id=?', [id], (err, result) => {
    if (err) return res.status(500).json(err);
    res.json({ message: 'Record deleted successfully' });
  });
});

module.exports = router;
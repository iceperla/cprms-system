const Car = require('../models/Car');

exports.createCar = async (req, res) => {
  try {
    const car = await Car.create(req.body);
    res.json(car);
  } catch (err) {
    res.status(500).json(err.message);
  }
};

exports.getCars = async (req, res) => {
  try {
    const cars = await Car.find();
    res.json(cars);
  } catch (err) {
    res.status(500).json(err.message);  
  }
};

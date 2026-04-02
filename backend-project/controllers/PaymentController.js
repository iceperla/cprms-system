const Payment = require('../models/Payment');

exports.createPayment = async (req, res) => {
  try {
    const payment = await Payment.create(req.body);
    res.json(payment);
  } catch (err) {
    res.status(500).json(err.message);
  }
};

exports.getPayments = async (req, res) => {
  try {
    const payments = await Payment.find().populate('car');
    res.json(payments);
  } catch (err) {
    res.status(500).json(err.message);
  }
};

const User = require('../models/User');
const bcrypt = require('bcryptjs');

exports.registerUser = async (req, res) => {
  try {
    const user = await User.create(req.body);
    res.json(user);
  } catch (err) {
    res.status(500).json(err.message);
  }
};

exports.loginUser = async (req, res) => {
  try {
    const user = await User.findOne({ username: req.body.username });
    if (!user) return res.status(400).json('User not found');

    const isMatch = await bcrypt.compare(req.body.password, user.password);
    res.json(isMatch ? 'Login success' : 'Wrong password');
  } catch (err) {
    res.status(500).json(err.message);
  }
};

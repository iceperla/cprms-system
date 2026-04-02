const ServiceRecord = require('../models/ServiceRecord');

exports.createRecord = async (req, res) => {
  try {
    const record = await ServiceRecord.create(req.body);
    res.json(record);
  } catch (err) {
    res.status(500).json(err.message);
  }
};

exports.getRecords = async (req, res) => {
  try {
    const records = await ServiceRecord
      .find()
      .populate('car service');
    res.json(records);
  } catch (err) {
    res.status(500).json(err.message);
  }
};

exports.updateRecord = async (req, res) => {
  try {
    const record = await ServiceRecord.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    res.json(record);
  } catch (err) {
    res.status(500).json(err.message);
  }
};

exports.deleteRecord = async (req, res) => {
  try {
    await ServiceRecord.findByIdAndDelete(req.params.id);
    res.json({ message: 'Service record deleted' });
  } catch (err) {
    res.status(500).json(err.message);
  }
};

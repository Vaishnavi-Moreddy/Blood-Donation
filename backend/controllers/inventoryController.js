const BloodInventory = require('../models/BloodInventory');

exports.getAllInventory = async (req, res) => {
  try {
    const inventory = await BloodInventory.find().populate('hospitalId', 'name');
    res.json(inventory);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
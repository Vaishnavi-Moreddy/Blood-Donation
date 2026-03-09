const BloodRequest = require('../models/BloodRequest');
const BloodInventory = require('../models/BloodInventory');

exports.createRequest = async (req, res) => {
  const { patientName, bloodGroup, hospitalName, location, contactNumber, urgency } = req.body;

  try {
    const request = new BloodRequest({ patientName, bloodGroup, hospitalName, location, contactNumber, urgency, requestedBy: req.user.id });
    await request.save();
    res.status(201).json(request);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getRequests = async (req, res) => {
  try {
    const requests = await BloodRequest.find({ requestedBy: req.user.id }).populate('acceptedBy', 'name');
    res.json(requests);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.updateInventory = async (req, res) => {
  const { bloodGroup, unitsAvailable } = req.body;

  try {
    const inventory = await BloodInventory.findOneAndUpdate(
      { hospitalId: req.user.id, bloodGroup },
      { unitsAvailable },
      { new: true, upsert: true }
    );
    res.json(inventory);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getInventory = async (req, res) => {
  try {
    const inventory = await BloodInventory.find({ hospitalId: req.user.id });
    res.json(inventory);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
const BloodRequest = require('../models/BloodRequest');

exports.getAllRequests = async (req, res) => {
  try {
    const requests = await BloodRequest.find().populate('requestedBy', 'name').populate('acceptedBy', 'name');
    res.json(requests);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.searchDonors = async (req, res) => {
  const { bloodGroup, location } = req.query;
  try {
    const donors = await User.find({ role: 'donor', bloodGroup, location, availability: true }).select('-password');
    res.json(donors);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
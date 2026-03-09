const mongoose = require('mongoose');

const hospitalSchema = new mongoose.Schema({
  name: { type: String, required: true },
  address: { type: String, required: true },
  location: { type: String, required: true },
  latitude: { type: Number, required: true },
  longitude: { type: Number, required: true },
  contactNumber: { type: String, required: true },
  email: { type: String, required: true },
  isApproved: { type: Boolean, default: false },
  totalRequests: { type: Number, default: 0 },
  totalDonations: { type: Number, default: 0 },
}, { timestamps: true });

module.exports = mongoose.model('Hospital', hospitalSchema);
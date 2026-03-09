const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  role: { type: String, enum: ['donor', 'hospital', 'admin'], required: true },
  bloodGroup: {
    type: String,
    enum: ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'],
    sparse: true
  },
  phone: { type: String, required: true },
  location: { type: String, required: true },
  latitude: { type: Number },
  longitude: { type: Number },
  availability: { type: Boolean, default: true },
  isApproved: { type: Boolean, default: false }, // for hospitals
  totalDonations: { type: Number, default: 0 },
  lastDonationDate: { type: Date },
}, { timestamps: true });

module.exports = mongoose.model('User', userSchema);
const mongoose = require('mongoose');

const donationHistorySchema = new mongoose.Schema({
  donorId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  hospitalId: { type: mongoose.Schema.Types.ObjectId, ref: 'Hospital', required: true },
  bloodGroup: { type: String, enum: ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'], required: true },
  unitsDonated: { type: Number, default: 1, min: 1 },
  donationDate: { type: Date, default: Date.now },
  status: { type: String, enum: ['completed', 'pending', 'cancelled'], default: 'completed' },
  notes: { type: String },
}, { timestamps: true });

// Index for efficient queries
donationHistorySchema.index({ donorId: 1, donationDate: -1 });
donationHistorySchema.index({ hospitalId: 1, donationDate: -1 });

module.exports = mongoose.model('DonationHistory', donationHistorySchema);
const User = require('../models/User');
const Hospital = require('../models/Hospital');
const BloodRequest = require('../models/BloodRequest');
const BloodInventory = require('../models/BloodInventory');
const DonationHistory = require('../models/DonationHistory');

exports.getUsers = async (req, res) => {
  try {
    const users = await User.find().select('-password');
    res.json(users);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.approveHospital = async (req, res) => {
  try {
    const user = await User.findByIdAndUpdate(req.params.id, { isApproved: true }, { new: true });
    res.json(user);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getAnalytics = async (req, res) => {
  try {
    const totalDonors = await User.countDocuments({ role: 'donor' });
    const totalHospitals = await Hospital.countDocuments();
    const activeRequests = await BloodRequest.countDocuments({ status: 'pending' });
    const completedDonations = await DonationHistory.countDocuments();

    // Blood group statistics
    const bloodGroupStats = await User.aggregate([
      { $match: { role: 'donor' } },
      { $group: { _id: '$bloodGroup', count: { $sum: 1 } } },
      { $sort: { count: -1 } }
    ]);

    // Monthly donations for the last 12 months
    const monthlyDonations = await DonationHistory.aggregate([
      {
        $match: {
          donationDate: {
            $gte: new Date(Date.now() - 365 * 24 * 60 * 60 * 1000)
          }
        }
      },
      {
        $group: {
          _id: {
            year: { $year: '$donationDate' },
            month: { $month: '$donationDate' }
          },
          count: { $sum: 1 }
        }
      },
      {
        $sort: { '_id.year': 1, '_id.month': 1 }
      },
      {
        $project: {
          month: {
            $concat: [
              {
                $arrayElemAt: [
                  ['', 'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
                  '$_id.month'
                ]
              },
              ' ',
              { $toString: '$_id.year' }
            ]
          },
          count: 1
        }
      }
    ]);

    // Request status statistics
    const requestStatusStats = await BloodRequest.aggregate([
      { $group: { _id: '$status', count: { $sum: 1 } } },
      { $sort: { count: -1 } }
    ]);

    // Total blood units available
    const totalBloodUnits = await BloodInventory.aggregate([
      { $group: { _id: null, total: { $sum: '$unitsAvailable' } } }
    ]);

    res.json({
      totalDonors,
      totalHospitals,
      activeRequests,
      completedDonations,
      totalBloodUnits: totalBloodUnits[0]?.total || 0,
      bloodGroupStats: bloodGroupStats.reduce((acc, stat) => {
        acc[stat._id] = stat.count;
        return acc;
      }, {}),
      monthlyDonations,
      requestStatusStats: requestStatusStats.map(stat => ({
        status: stat._id,
        count: stat.count
      }))
    });
  } catch (err) {
    console.error('Analytics error:', err);
    res.status(500).json({ message: err.message });
  }
};

exports.getRecentActivity = async (req, res) => {
  try {
    const recentDonations = await DonationHistory.find()
      .populate('donorId', 'name')
      .populate('hospitalId', 'name')
      .sort({ createdAt: -1 })
      .limit(10)
      .select('donorId hospitalId bloodGroup unitsDonated createdAt');

    const recentRequests = await BloodRequest.find()
      .populate('requestedBy', 'name')
      .populate('hospitalId', 'name')
      .sort({ createdAt: -1 })
      .limit(10)
      .select('patientName bloodGroup unitsRequired status requestedBy hospitalId createdAt');

    const activities = [];

    recentDonations.forEach(donation => {
      activities.push({
        type: 'donation',
        message: `${donation.donorId?.name || 'Unknown'} donated ${donation.unitsDonated} units of ${donation.bloodGroup} blood at ${donation.hospitalId?.name || 'Unknown'}`,
        timestamp: donation.createdAt
      });
    });

    recentRequests.forEach(request => {
      activities.push({
        type: 'request',
        message: `New ${request.bloodGroup} blood request (${request.unitsRequired} units) for ${request.patientName} at ${request.hospitalId?.name || 'Unknown'}`,
        timestamp: request.createdAt
      });
    });

    // Sort by timestamp and take latest 20
    activities.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
    const recentActivities = activities.slice(0, 20);

    res.json(recentActivities);
  } catch (err) {
    console.error('Recent activity error:', err);
    res.status(500).json({ message: err.message });
  }
};

exports.getDashboardStats = async (req, res) => {
  try {
    const stats = await this.getAnalytics(req, res);
    // The getAnalytics function already sends the response, so we don't need to do it again
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
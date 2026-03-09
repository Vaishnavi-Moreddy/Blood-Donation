const User = require('../models/User');
const BloodRequest = require('../models/BloodRequest');

exports.getProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select('-password');
    res.json(user);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.updateProfile = async (req, res) => {
  const { name, bloodGroup, location, phone, availability, latitude, longitude } = req.body;

  try {
    const user = await User.findByIdAndUpdate(
      req.user.id,
      { name, bloodGroup, location, phone, availability, latitude, longitude },
      { new: true }
    ).select('-password');
    res.json(user);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getNearbyRequests = async (req, res) => {
  try {
    // Simple location match, in real app use geolocation
    const requests = await BloodRequest.find({ status: 'pending', location: req.query.location }).populate('requestedBy', 'name');
    res.json(requests);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.acceptRequest = async (req, res) => {
  try {
    const request = await BloodRequest.findByIdAndUpdate(req.params.id, { status: 'accepted', acceptedBy: req.user.id }, { new: true });
    res.json(request);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.searchDonors = async (req, res) => {
  try {
    const { bloodGroup, location, latitude, longitude } = req.query;

    if (!bloodGroup) {
      return res.status(400).json({ message: 'Blood group is required' });
    }

    let query = {
      role: 'donor',
      bloodGroup: bloodGroup,
      availability: true
    };

    // Add location-based filtering if coordinates provided
    if (latitude && longitude) {
      // Simple distance calculation (in a real app, use MongoDB's geospatial queries)
      query.latitude = { $exists: true };
      query.longitude = { $exists: true };
    }

    // Add text-based location search
    if (location) {
      query.location = { $regex: location, $options: 'i' };
    }

    const donors = await User.find(query)
      .select('name bloodGroup location phone availability latitude longitude totalDonations lastDonationDate')
      .sort({ totalDonations: -1, lastDonationDate: 1 }) // Prioritize experienced donors
      .limit(50);

    // If coordinates provided, sort by distance
    if (latitude && longitude) {
      const userLat = parseFloat(latitude);
      const userLng = parseFloat(longitude);

      donors.sort((a, b) => {
        if (!a.latitude || !a.longitude || !b.latitude || !b.longitude) return 0;

        const distA = Math.sqrt(
          Math.pow(a.latitude - userLat, 2) + Math.pow(a.longitude - userLng, 2)
        );
        const distB = Math.sqrt(
          Math.pow(b.latitude - userLat, 2) + Math.pow(b.longitude - userLng, 2)
        );

        return distA - distB;
      });
    }

    res.json(donors);
  } catch (err) {
    console.error('Donor search error:', err);
    res.status(500).json({ message: err.message });
  }
};
const express = require('express');
const { auth, roleCheck } = require('../middleware/auth');
const {
  getProfile,
  updateProfile,
  getNearbyRequests,
  acceptRequest,
  searchDonors
} = require('../controllers/donorController');

const router = express.Router();

router.get('/profile', auth, roleCheck(['donor']), getProfile);
router.put('/profile', auth, roleCheck(['donor']), updateProfile);
router.get('/requests', auth, roleCheck(['donor']), getNearbyRequests);
router.put('/requests/:id/accept', auth, roleCheck(['donor']), acceptRequest);
router.get('/search', auth, searchDonors);

module.exports = router;
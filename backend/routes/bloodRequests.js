const express = require('express');
const { auth } = require('../middleware/auth');
const { getAllRequests, searchDonors } = require('../controllers/bloodRequestController');

const router = express.Router();

router.get('/', auth, getAllRequests);
router.get('/search-donors', auth, searchDonors);

module.exports = router;
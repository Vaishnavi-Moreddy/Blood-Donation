const express = require('express');
const { auth, roleCheck } = require('../middleware/auth');
const {
  getUsers,
  approveHospital,
  getAnalytics,
  getRecentActivity,
  getDashboardStats
} = require('../controllers/adminController');

const router = express.Router();

router.get('/users', auth, roleCheck(['admin']), getUsers);
router.put('/users/:id/approve', auth, roleCheck(['admin']), approveHospital);
router.get('/analytics', auth, roleCheck(['admin']), getAnalytics);
router.get('/recent-activity', auth, roleCheck(['admin']), getRecentActivity);
router.get('/dashboard-stats', auth, roleCheck(['admin']), getDashboardStats);

module.exports = router;
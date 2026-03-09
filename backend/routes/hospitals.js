const express = require('express');
const { auth, roleCheck } = require('../middleware/auth');
const { createRequest, getRequests, updateInventory, getInventory } = require('../controllers/hospitalController');

const router = express.Router();

router.post('/requests', auth, roleCheck(['hospital']), createRequest);
router.get('/requests', auth, roleCheck(['hospital']), getRequests);
router.put('/inventory', auth, roleCheck(['hospital']), updateInventory);
router.get('/inventory', auth, roleCheck(['hospital']), getInventory);

module.exports = router;
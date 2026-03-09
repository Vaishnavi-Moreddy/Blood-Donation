const express = require('express');
const { auth } = require('../middleware/auth');
const { getAllInventory } = require('../controllers/inventoryController');

const router = express.Router();

router.get('/', auth, getAllInventory);

module.exports = router;
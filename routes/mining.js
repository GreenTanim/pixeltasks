const express = require('express');
const router = express.Router();
const { startMining } = require('../controllers/mining');

router.post('/start', startMining);

module.exports = router;
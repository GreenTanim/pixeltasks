const express = require('express');
const router = express.Router();

router.get('/', (req, res) => {
  res.send('API is working');
const miningRoutes = require('./mining');

router.use('/mining', miningRoutes);
});

module.exports = router;
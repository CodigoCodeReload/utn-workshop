const express = require('express');
const authenticateToken = require('../middleware/auth');
const router = express.Router();

// GET /api/data - Protected endpoint
router.get('/data', authenticateToken, (req, res) => {
  // In a real application, you would fetch data based on the authenticated user
  res.json({
    message: 'This is protected data!',
    user: req.user
  });
});

module.exports = router;

const express = require('express');
const dataController = require('../controllers/dataController');
const { authenticateToken } = require('../middleware/authMiddleware');

const router = express.Router();

router.get('/', authenticateToken, dataController.getData);

module.exports = router;

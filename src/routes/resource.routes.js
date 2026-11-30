const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/auth');
const resourceController = require('../controllers/resource.controller');

// Aplica el middleware de autenticación a todas las rutas del recurso
router.use(authMiddleware);

router.get('/', resourceController.getResources);
router.get('/:id', resourceController.getResourceById);
router.post('/', resourceController.createResource);

module.exports = router;

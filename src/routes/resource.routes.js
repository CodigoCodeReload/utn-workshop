const { Router } = require('express');
const { authMiddleware } = require('../middlewares/auth.middleware');
const ResourceRepository = require('../repositories/resource.repository');
const ResourceService = require('../services/resource.service');
const ResourceController = require('../controllers/resource.controller');

const router = Router();

// Inyección de Dependencias
const repository = new ResourceRepository();
const service = new ResourceService(repository);
const controller = new ResourceController(service);

// Definición de Rutas
router.post('/', authMiddleware, controller.handleCreateRequest);
router.get('/', authMiddleware, controller.handleGetAllRequest);
router.get('/:id', authMiddleware, controller.handleGetByIdRequest);

module.exports = router;

const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/auth'); // Asumiendo que existe un middleware de autenticación

// Simulación de datos en memoria
let resources = [
  { id: 1, name: 'Recurso 1' },
  { id: 2, name: 'Recurso 2' }
];
let nextId = 3;

// GET /api/resource
router.get('/resource', authMiddleware, (req, res) => {
  res.status(200).json(resources);
});

// GET /api/resource/:id
router.get('/resource/:id', authMiddleware, (req, res) => {
  const id = parseInt(req.params.id);
  const resource = resources.find(r => r.id === id);
  if (resource) {
    res.status(200).json(resource);
  } else {
    res.status(404).json({ message: 'Recurso no encontrado' });
  }
});

// POST /api/resource
router.post('/resource', authMiddleware, (req, res) => {
  const { name } = req.body;
  if (!name) {
    return res.status(400).json({ message: 'El nombre del recurso es requerido' });
  }
  const newResource = {
    id: nextId++,
    name: name
  };
  resources.push(newResource);
  res.status(201).json(newResource);
});

module.exports = router;
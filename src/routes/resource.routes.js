const express = require('express');
const router = express.Router();

// Placeholder para las rutas del recurso. Se implementarán en tareas futuras.

router.get('/', (req, res) => {
  res.status(200).json({ message: 'Recurso obtenido exitosamente' });
});

router.post('/', (req, res) => {
  res.status(201).json({ message: 'Recurso creado exitosamente', data: req.body });
});

router.get('/:id', (req, res) => {
  const { id } = req.params;
  res.status(200).json({ message: `Recurso con ID ${id} obtenido exitosamente` });
});

router.put('/:id', (req, res) => {
  const { id } = req.params;
  res.status(200).json({ message: `Recurso con ID ${id} actualizado exitosamente`, data: req.body });
});

router.delete('/:id', (req, res) => {
  const { id } = req.params;
  res.status(200).json({ message: `Recurso con ID ${id} eliminado exitosamente` });
});

module.exports = router;

const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/auth');

// Endpoint protegido que requiere autenticación
router.post('/', authMiddleware, (req, res) => {
  // Lógica para crear una nueva cita
  // req.user está disponible gracias al authMiddleware
  console.log('Usuario autenticado:', req.user);
  res.status(201).json({ message: 'Cita creada exitosamente', appointment: { id: 'appt_abc', ...req.body } });
});

// Endpoint protegido para consultar citas
router.get('/', authMiddleware, (req, res) => {
  // Lógica para obtener citas
  console.log('Usuario autenticado:', req.user);
  res.json({ message: 'Lista de citas', appointments: [{ id: 'appt_xyz', service: 'Mantenimiento', date: '2023-10-27T10:00:00Z' }] });
});

module.exports = router;

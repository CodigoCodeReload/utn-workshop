const express = require('express');
const router = express.Router();

// Middleware de autenticación (simulado)
const authenticate = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (token === 'secret-token-123') {
    next();
  } else {
    res.sendStatus(401);
  }
};

// Rutas de citas (protegidas por autenticación)
router.post('/', authenticate, (req, res) => {
  // Lógica para crear una nueva cita
  res.status(201).json({ message: 'Cita creada exitosamente' });
});

router.get('/', authenticate, (req, res) => {
  // Lógica para obtener todas las citas
  res.json([{ id: 1, service: 'Mecánica General', date: '2023-10-27', time: '10:00' }]);
});

module.exports = router;

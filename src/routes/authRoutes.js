const express = require('express');
const router = express.Router();

// Definir rutas de autenticación aquí
router.post('/register', (req, res) => {
  // Lógica de registro
  res.send('Registro de usuario');
});

router.post('/login', (req, res) => {
  // Lógica de login
  res.send('Inicio de sesión');
});

module.exports = router;

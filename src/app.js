const express = require('express');
const app = express();

// Middleware para verificar el token (simulado)
const authenticateToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (token == null) {
    return res.sendStatus(401); // No autorizado
  }

  // Aquí iría la lógica real de verificación del token
  // Por ahora, asumimos que si hay token, es válido para este test
  next();
};

// Ruta protegida de ejemplo
app.get('/api/data', authenticateToken, (req, res) => {
  res.json({ message: 'Datos protegidos' });
});

module.exports = app;

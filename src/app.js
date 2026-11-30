const express = require('express');
const app = express();

// Middlewares
app.use(express.json());

// Rutas (placeholder)
app.get('/', (req, res) => {
  res.send('API de Taller Mecánico');
});

// Aquí irían las rutas para reserva, consulta de estado, etc.

module.exports = app;

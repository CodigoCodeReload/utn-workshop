const express = require('express');
const resourceRoutes = require('./routes/resource.routes');

const app = express();

// Middlewares Globales
app.use(express.json());

// Endpoints de la API
app.use('/api/resources', resourceRoutes);

// Manejador de Ruta No Encontrada (404)
app.use((req, res) => {
  res.status(404).json({
    success: false,
    error: 'NotFound',
    message: `La ruta ${req.originalUrl} no existe`
  });
});

module.exports = app;

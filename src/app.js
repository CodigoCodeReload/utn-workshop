const express = require('express');
const resourceRoutes = require('./routes/resource.routes');

const app = express();

app.use(express.json());

// Endpoint de verificación de estado (Público)
app.get('/health', (req, res) => {
  res.status(200).json({ status: 'OK', timestamp: new Date().toISOString() });
});

// Rutas API del recurso (Protegidas)
app.use('/api/resource', resourceRoutes);

// Manejador 404
app.use((req, res) => {
  res.status(404).json({ error: 'Not Found', message: `La ruta ${req.originalUrl} no existe` });
});

module.exports = app;

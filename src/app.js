const express = require('express');
const appointmentRoutes = require('./routes/appointmentRoutes');

const app = express();

app.use(express.json()); // Para parsear cuerpos de solicitud JSON

// Montar las rutas de citas en /api/citas
app.use('/api/citas', appointmentRoutes);

// Endpoint de salud básico
app.get('/health', (req, res) => {
  res.status(200).send('OK');
});

module.exports = app;

const express = require('express');
const app = express();

// Middlewares
app.use(express.json());

// Rutas (ejemplo, se deben implementar las rutas específicas del negocio)
app.get('/', (req, res) => {
  res.send('API de Reserva de Citas');
});

// Aquí se importarían y usarían las rutas de reserva, consulta, notificaciones, etc.
// const bookingRoutes = require('./routes/bookingRoutes');
// app.use('/api/bookings', bookingRoutes);

module.exports = app;

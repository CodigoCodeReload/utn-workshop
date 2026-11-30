const express = require('express');
const cors = require('cors');

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// Rutas (a ser definidas)
// const appointmentRoutes = require('./routes/appointmentRoutes');
// app.use('/api/appointments', appointmentRoutes);

// Manejo de errores básico
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).send('¡Algo salió mal!');
});

module.exports = app;

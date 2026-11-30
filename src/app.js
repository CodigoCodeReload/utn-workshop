const express = require('express');
const ErrorMiddleware = require('./middlewares/error.middleware');

const app = express();

app.use(express.json());

// Aquí irían las rutas de tu aplicación
// Ejemplo:
// const appointmentRoutes = require('./routes/appointment.routes');
// app.use('/api/appointments', appointmentRoutes);

// Middleware de manejo de errores
app.use(ErrorMiddleware.handleError);

module.exports = app;
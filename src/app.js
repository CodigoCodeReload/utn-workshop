const express = require('express');
const cors = require('cors');
const helmet = require('helmet');

const app = express();

// Middlewares de seguridad
app.use(helmet());
app.use(cors());

// Middlewares de parsing
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Rutas (a definir en archivos separados y luego importar aquí)
// const appointmentRoutes = require('./routes/appointments');
// const statusRoutes = require('./routes/status');

// app.use('/api/appointments', appointmentRoutes);
// app.use('/api/status', statusRoutes);

// Middleware de manejo de errores (a definir)
// app.use((err, req, res, next) => {
//   console.error(err.stack);
//   res.status(500).send('¡Algo salió mal!');
// });

module.exports = app;

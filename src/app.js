const express = require('express');
const appointmentRoutes = require('./routes/appointments');

const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());

app.use('/api/appointments', appointmentRoutes);

// Ruta de prueba para verificar que el servidor está corriendo
app.get('/', (req, res) => {
  res.send('API de Citas funcionando!');
});

app.listen(port, () => {
  console.log(`Servidor corriendo en http://localhost:${port}`);
});

module.exports = app;

const express = require('express');
const dotenv = require('dotenv');

dotenv.config();

const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());

// Rutas de la API (a implementar)
// app.use('/api/citas', citasRoutes);
// app.use('/api/vehiculos', vehiculosRoutes);

app.get('/', (req, res) => {
  res.send('API del Taller Automotriz');
});

app.listen(port, () => {
  console.log(`Servidor corriendo en http://localhost:${port}`);
});

module.exports = app; // Exportar para testing

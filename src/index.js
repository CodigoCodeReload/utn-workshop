const express = require('express');
const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());

// Rutas de ejemplo (a implementar)
app.get('/', (req, res) => {
  res.send('API de Citas y Reparaciones de Vehículos');
});

// Aquí irían las rutas para:
// - Reserva de Citas
// - Consulta de Estado
// - Notificaciones

app.listen(port, () => {
  console.log(`Servidor corriendo en http://localhost:${port}`);
});

module.exports = app; // Exportar para tests

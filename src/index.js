const express = require('express');
const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());

// Rutas de la API (a implementar)
app.get('/', (req, res) => {
  res.send('API del Servicio de Autos - ¡Hola!');
});

// Endpoint para reservar citas (a implementar)
app.post('/appointments', (req, res) => {
  // Lógica para crear una cita
  res.status(201).json({ message: 'Cita creada exitosamente' });
});

// Endpoint para consultar estado del vehículo (a implementar)
app.get('/vehicle-status/:trackingCode', (req, res) => {
  const { trackingCode } = req.params;
  // Lógica para obtener el estado del vehículo
  res.json({ trackingCode, status: 'En Diagnóstico' });
});

// Endpoint para notificaciones (a implementar)
app.post('/notifications', (req, res) => {
  // Lógica para enviar notificaciones
  res.json({ message: 'Notificación enviada' });
});

const server = app.listen(port, () => {
  console.log(`Servidor backend escuchando en http://localhost:${port}`);
});

module.exports = server; // Exportar para pruebas

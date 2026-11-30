const express = require('express');
const router = express.Router();

// Definir rutas de datos aquí
router.post('/appointments', (req, res) => {
  // Lógica para crear citas
  res.send('Crear cita');
});

router.get('/appointments/:id', (req, res) => {
  // Lógica para obtener detalles de cita
  res.send('Detalle de cita');
});

router.get('/vehicle-status/:trackingCode', (req, res) => {
  // Lógica para consultar estado del vehículo
  res.send('Estado del vehículo');
});

module.exports = router;

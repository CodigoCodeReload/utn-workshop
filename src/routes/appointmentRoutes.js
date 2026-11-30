const express = require('express');
const appointmentController = require('../controllers/appointmentController');

const router = express.Router();

// Ruta para crear una nueva cita
router.post('/', appointmentController.createAppointment);

// Placeholder para otras rutas si son necesarias
// router.get('/:id/status', appointmentController.getAppointmentStatus);
// router.get('/available-slots', appointmentController.getAvailableSlots);

module.exports = router;

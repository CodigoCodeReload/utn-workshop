const appointmentService = require('../services/appointmentService');

exports.createAppointment = async (req, res) => {
  try {
    const appointmentData = req.body;
    // Aquí iría la lógica para validar los datos de la cita si no se hace en el servicio
    const newAppointment = await appointmentService.createAppointment(appointmentData);
    res.status(201).json(newAppointment);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Placeholder para otras funciones del controlador si son necesarias
// exports.getAppointmentStatus = async (req, res) => { ... };
// exports.getAvailableSlots = async (req, res) => { ... };

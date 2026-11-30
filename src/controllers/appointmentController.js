const appointmentService = require('../services/appointmentService');

exports.createAppointment = async (req, res) => {
  try {
    const { service, date, time, vehicleId } = req.body;
    if (!service || !date || !time || !vehicleId) {
      return res.status(400).json({ message: 'Missing required fields for appointment creation' });
    }
    const newAppointment = await appointmentService.createAppointment(service, date, time, vehicleId);
    res.status(201).json(newAppointment);
  } catch (error) {
    console.error('Error creating appointment:', error);
    res.status(500).json({ message: 'Internal server error while creating appointment' });
  }
};

exports.getAvailableSlots = async (req, res) => {
  try {
    const { service, date } = req.query;
    if (!service || !date) {
      return res.status(400).json({ message: 'Service and date are required to find available slots' });
    }
    const availableSlots = await appointmentService.findAvailableSlots(service, date);
    res.status(200).json(availableSlots);
  } catch (error) {
    console.error('Error fetching available slots:', error);
    res.status(500).json({ message: 'Internal server error while fetching available slots' });
  }
};

exports.getAppointmentStatus = async (req, res) => {
  try {
    const { trackingCode } = req.params;
    if (!trackingCode) {
      return res.status(400).json({ message: 'Tracking code is required' });
    }
    const appointmentStatus = await appointmentService.getAppointmentStatus(trackingCode);
    if (!appointmentStatus) {
      return res.status(404).json({ message: 'Appointment not found' });
    }
    res.status(200).json(appointmentStatus);
  } catch (error) {
    console.error('Error fetching appointment status:', error);
    res.status(500).json({ message: 'Internal server error while fetching appointment status' });
  }
};

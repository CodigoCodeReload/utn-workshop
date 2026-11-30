const { v4: uuidv4 } = require('uuid');
const appointmentRepository = require('../repositories/appointmentRepository');
const notificationService = require('./notificationService');

const getVehicleStatus = (appointmentId) => {
  // Placeholder for actual status logic
  // In a real scenario, this would query a database or another service
  const statuses = ['Recepción', 'En Diagnóstico', 'En Reparación', 'Listo'];
  const randomStatus = statuses[Math.floor(Math.random() * statuses.length)];
  return randomStatus;
};

exports.createAppointment = async (service, date, time, vehicleId) => {
  const appointmentId = uuidv4();
  const trackingCode = `APP-${Date.now()}-${appointmentId.substring(0, 8)}`;
  const initialStatus = 'Recepción';

  const newAppointment = {
    id: appointmentId,
    trackingCode,
    service,
    date,
    time,
    vehicleId,
    status: initialStatus,
    createdAt: new Date()
  };

  await appointmentRepository.save(newAppointment);

  // Trigger confirmation email
  await notificationService.sendConfirmationEmail(newAppointment.email, newAppointment);

  return {
    message: 'Appointment created successfully',
    trackingCode: newAppointment.trackingCode,
    status: newAppointment.status
  };
};

exports.findAvailableSlots = async (service, date) => {
  // Placeholder for actual availability logic
  // This would involve checking existing appointments and service capacity
  const allSlots = ['09:00', '10:00', '11:00', '14:00', '15:00'];
  const bookedSlots = await appointmentRepository.findBookedSlots(service, date);
  const availableSlots = allSlots.filter(slot => !bookedSlots.includes(slot));
  return { date, service, availableSlots };
};

exports.getAppointmentStatus = async (trackingCode) => {
  const appointment = await appointmentRepository.findByTrackingCode(trackingCode);
  if (!appointment) {
    return null;
  }
  // In a real system, status might be updated dynamically or based on external factors.
  // For this example, we'll simulate a status update.
  const currentStatus = getVehicleStatus(appointment.id);
  appointment.status = currentStatus; // Update status for this retrieval
  // Optionally, persist this updated status if it's a real-time change
  // await appointmentRepository.updateStatus(trackingCode, currentStatus);
  return {
    trackingCode: appointment.trackingCode,
    service: appointment.service,
    date: appointment.date,
    time: appointment.time,
    status: appointment.status
  };
};

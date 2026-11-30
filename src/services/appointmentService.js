const appointmentRepository = require('../repositories/appointmentRepository');
const { generateTrackingCode } = require('../utils/trackingCodeGenerator');
const { sendConfirmationEmail } = require('../utils/emailSender'); // Asumiendo que existe esta utilidad
const moment = require('moment-timezone');

const BUSINESS_HOURS_START = 9; // 9 AM
const BUSINESS_HOURS_END = 17; // 5 PM
const APPOINTMENT_DURATION_MINUTES = 60;
const MAX_APPOINTMENTS_PER_HOUR = 1;
const TIMEZONE = 'America/Mexico_City'; // Ejemplo de zona horaria

async function createAppointment(appointmentData) {
  const { service, date, time, customerInfo } = appointmentData;

  if (!service || !date || !time || !customerInfo) {
    throw new Error('Todos los campos son requeridos: service, date, time, customerInfo.');
  }

  const appointmentDateTime = moment.tz(`${date} ${time}`, 'YYYY-MM-DD HH:mm', TIMEZONE);

  if (!appointmentDateTime.isValid()) {
    throw new Error('Formato de fecha u hora inválido.');
  }

  // Validar si la hora está dentro del horario comercial
  const hour = appointmentDateTime.hour();
  if (hour < BUSINESS_HOURS_START || hour >= BUSINESS_HOURS_END) {
    throw new Error('La cita debe ser dentro del horario comercial (9 AM - 5 PM).');
  }

  // Validar si la hora ya está ocupada
  const existingAppointments = await appointmentRepository.findAppointmentsByDateTime(appointmentDateTime.toDate());
  if (existingAppointments.length >= MAX_APPOINTMENTS_PER_HOUR) {
    throw new Error('No hay disponibilidad en el horario seleccionado.');
  }

  const trackingCode = generateTrackingCode();
  const newAppointment = {
    ...appointmentData,
    trackingCode,
    status: 'Pendiente',
    createdAt: new Date(),
    updatedAt: new Date()
  };

  const createdAppointment = await appointmentRepository.create(newAppointment);

  // Enviar email de confirmación (asíncrono)
  sendConfirmationEmail(customerInfo.email, createdAppointment).catch(console.error);

  return createdAppointment;
}

async function getAppointmentById(id) {
  return appointmentRepository.findById(id);
}

async function getAppointmentStatusByTrackingCode(trackingCode) {
  const appointment = await appointmentRepository.findByTrackingCode(trackingCode);
  if (!appointment) {
    return null;
  }
  return { status: appointment.status };
}

async function getAvailableSlots(date) {
  const targetDate = moment.tz(date, 'YYYY-MM-DD', TIMEZONE);
  if (!targetDate.isValid()) {
    throw new Error('Formato de fecha inválido. Use YYYY-MM-DD.');
  }

  const appointmentsOnDate = await appointmentRepository.findAppointmentsByDate(targetDate.toDate());

  const availableSlots = [];
  for (let hour = BUSINESS_HOURS_START; hour < BUSINESS_HOURS_END; hour++) {
    const potentialSlot = targetDate.clone().hour(hour).minute(0).second(0).millisecond(0);
    const appointmentsInThisHour = appointmentsOnDate.filter(app => moment.tz(app.date, TIMEZONE).hour() === hour);

    if (appointmentsInThisHour.length < MAX_APPOINTMENTS_PER_HOUR) {
      availableSlots.push(potentialSlot.format('HH:mm'));
    }
  }

  return availableSlots;
}

// Función para actualizar el estado (ejemplo, podría ser llamada por otro servicio o proceso)
async function updateAppointmentStatus(trackingCode, newStatus) {
    const appointment = await appointmentRepository.findByTrackingCode(trackingCode);
    if (!appointment) {
        throw new Error('Cita no encontrada.');
    }
    appointment.status = newStatus;
    appointment.updatedAt = new Date();
    await appointmentRepository.update(appointment._id, appointment);
    // Aquí se podría disparar una notificación al cliente
    return appointment;
}

module.exports = {
  createAppointment,
  getAppointmentById,
  getAppointmentStatusByTrackingCode,
  getAvailableSlots,
  updateAppointmentStatus
};

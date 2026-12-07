// In-memory database for demonstration purposes.
// In a real application, this would interact with a persistent database (e.g., PostgreSQL, MongoDB).
const appointments = [];

exports.save = async (appointment) => {
  appointments.push(appointment);
  console.log(`Appointment saved: ${appointment.id}`);
  return appointment;
};

exports.findByTrackingCode = async (trackingCode) => {
  return appointments.find(app => app.trackingCode === trackingCode) || null;
};

exports.findBookedSlots = async (service, date) => {
  // Simulate finding booked slots for a given service and date
  const booked = appointments.filter(app => app.service === service && app.date === date);
  return booked.map(app => app.time);
};

exports.updateStatus = async (trackingCode, status) => {
  const appointmentIndex = appointments.findIndex(app => app.trackingCode === trackingCode);
  if (appointmentIndex > -1) {
    appointments[appointmentIndex].status = status;
    console.log(`Status updated for ${trackingCode} to ${status}`);
    return appointments[appointmentIndex];
  }
  return null;
};

exports.getAll = async () => {
  return [...appointments];
};

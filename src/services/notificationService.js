const sendEmail = async (to, subject, body) => {
  console.log(`--- Sending Email ---`);
  console.log(`To: ${to}`);
  console.log(`Subject: ${subject}`);
  console.log(`Body: ${body}`);
  console.log(`---------------------
`);
  // In a real application, this would integrate with an email service (e.g., SendGrid, Nodemailer).
  return true;
};

exports.sendConfirmationEmail = async (email, appointment) => {
  const subject = 'Confirmación de Cita - Taller Mecánico';
  const body = `Estimado cliente,

Su cita ha sido confirmada:

Servicio: ${appointment.service}
Fecha: ${appointment.date}
Hora: ${appointment.time}
Código de Seguimiento: ${appointment.trackingCode}

Por favor, llegue 15 minutos antes de su cita.

Gracias,
El equipo del Taller Mecánico`;
  await sendEmail(email, subject, body);
};

exports.sendAppointmentStatusUpdateEmail = async (email, appointment) => {
  const subject = 'Actualización de Estado de Cita - Taller Mecánico';
  const body = `Estimado cliente,

El estado de su cita ha sido actualizado:

Servicio: ${appointment.service}
Fecha: ${appointment.date}
Hora: ${appointment.time}
Nuevo Estado: ${appointment.status}
Código de Seguimiento: ${appointment.trackingCode}

Gracias,
El equipo del Taller Mecánico`;
  await sendEmail(email, subject, body);
};

exports.sendPickupReadyEmail = async (email, appointment) => {
  const subject = 'Su Vehículo Está Listo para Recoger - Taller Mecánico';
  const body = `Estimado cliente,

¡Buenas noticias! Su vehículo está listo para ser recogido.

Servicio: ${appointment.service}
Fecha de Cita: ${appointment.date}
Hora de Cita: ${appointment.time}
Código de Seguimiento: ${appointment.trackingCode}

Por favor, recoja su vehículo lo antes posible.

Gracias,
El equipo del Taller Mecánico`;
  await sendEmail(email, subject, body);
};

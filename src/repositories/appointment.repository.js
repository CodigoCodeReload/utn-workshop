const BaseRepository = require('./base.repository');

class AppointmentRepository extends BaseRepository {
  constructor() {
    super();
    this.appointments = []; // Simulación de base de datos en memoria
    this.nextId = 1;
  }

  async find(query) {
    // Implementación básica de búsqueda por servicio, fecha y hora
    return this.appointments.filter(appointment => {
      let match = true;
      if (query.service && appointment.service !== query.service) {
        match = false;
      }
      if (query.date && appointment.date !== query.date) {
        match = false;
      }
      if (query.time && appointment.time !== query.time) {
        match = false;
      }
      return match;
    });
  }

  async findById(id) {
    return this.appointments.find(appointment => appointment.id === id) || null;
  }

  async create(data) {
    const newAppointment = {
      id: this.nextId++,
      ...data,
      status: 'Confirmed' // Estado inicial por defecto
    };
    this.appointments.push(newAppointment);
    return newAppointment;
  }

  // Métodos específicos para Appointment si fueran necesarios
  async updateStatus(id, status) {
    const appointment = await this.findById(id);
    if (appointment) {
      appointment.status = status;
      return appointment;
    }
    return null;
  }
}

module.exports = new AppointmentRepository();

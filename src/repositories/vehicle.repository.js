const BaseRepository = require('./base.repository');

class VehicleRepository extends BaseRepository {
  constructor() {
    super();
    this.vehicles = []; // Simulación de base de datos en memoria
    this.nextId = 1;
  }

  async find(query) {
    // Implementación básica de búsqueda por código de seguimiento o cliente
    return this.vehicles.filter(vehicle => {
      let match = true;
      if (query.trackingCode && vehicle.trackingCode !== query.trackingCode) {
        match = false;
      }
      if (query.clientId && vehicle.clientId !== query.clientId) {
        match = false;
      }
      return match;
    });
  }

  async findById(id) {
    return this.vehicles.find(vehicle => vehicle.id === id) || null;
  }

  async create(data) {
    const newVehicle = {
      id: this.nextId++,
      ...data,
      status: 'Received' // Estado inicial por defecto
    };
    this.vehicles.push(newVehicle);
    return newVehicle;
  }

  async updateStatus(trackingCode, status) {
    const vehicle = this.vehicles.find(v => v.trackingCode === trackingCode);
    if (vehicle) {
      vehicle.status = status;
      return vehicle;
    }
    return null;
  }

  async findByTrackingCode(trackingCode) {
    return this.vehicles.find(vehicle => vehicle.trackingCode === trackingCode) || null;
  }
}

module.exports = new VehicleRepository();

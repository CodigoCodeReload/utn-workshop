/**
 * Servicio de datos que abstrae la capa de persistencia/DB
 */
class ResourceService {
  constructor() {
    this.resources = [
      { id: 'res-1', name: 'Recurso Principal', status: 'active' },
      { id: 'res-2', name: 'Recurso Secundario', status: 'pending' }
    ];
  }

  async getAllResources() {
    return this.resources;
  }

  async getResourceById(id) {
    return this.resources.find(r => r.id === id) || null;
  }

  async createResource(data) {
    const newResource = {
      id: `res-${Date.now()}`,
      name: data.name || 'Nuevo Recurso',
      status: data.status || 'active',
      createdAt: new Date().toISOString()
    };
    this.resources.push(newResource);
    return newResource;
  }

  async updateResource(id, data) {
    const resourceIndex = this.resources.findIndex(r => r.id === id);
    if (resourceIndex === -1) {
      return null;
    }
    this.resources[resourceIndex] = {
      ...this.resources[resourceIndex],
      ...data,
      updatedAt: new Date().toISOString()
    };
    return this.resources[resourceIndex];
  }

  async deleteResource(id) {
    const initialLength = this.resources.length;
    this.resources = this.resources.filter(r => r.id !== id);
    return this.resources.length < initialLength;
  }
}

module.exports = new ResourceService();

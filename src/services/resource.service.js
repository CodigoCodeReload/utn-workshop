import ResourceRepository from '../repositories/resource.repository.js';

class ResourceService {
  findAll() {
    return ResourceRepository.getAll();
  }

  findById(id) {
    return ResourceRepository.getById(id);
  }

  create(data) {
    // Basic validation example
    if (!data.name) {
      throw new Error('Name is required');
    }
    return ResourceRepository.create(data);
  }

  update(id, data) {
    return ResourceRepository.update(id, data);
  }

  delete(id) {
    return ResourceRepository.delete(id);
  }
}

export default new ResourceService();

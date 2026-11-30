/**
 * Clase Abstracta BaseService
 */
class BaseService {
  constructor(repository) {
    if (new.target === BaseService) {
      throw new TypeError('No se puede instanciar directamente una clase abstracta BaseService');
    }
    this.repository = repository;
  }

  async findAll() {
    return await this.repository.find({});
  }

  async findById(id) {
    const results = await this.repository.find({ id });
    return results.length > 0 ? results[0] : null;
  }
}

module.exports = BaseService;

const BaseService = require('./base.service');

class ResourceService extends BaseService {
  constructor(repository) {
    super(repository);
  }

  /**
   * Procesamiento de negocio para un nuevo recurso.
   * Guarda la entidad con información adicional del creador y fecha de creación.
   * @param {object} payload - Los datos del recurso a procesar.
   * @param {object} [user] - El usuario que realiza la operación (opcional).
   * @returns {Promise<object>} La entidad guardada.
   */
  async processData(payload, user) {
    const entity = {
      ...payload,
      createdBy: user ? user.id : 'anonymous',
      createdAt: new Date().toISOString()
    };

    return await this.repository.save(entity);
  }
}

module.exports = ResourceService;

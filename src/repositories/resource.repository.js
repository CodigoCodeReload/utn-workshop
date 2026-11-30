/**
 * Capa de Persistencia de Datos
 */
class ResourceRepository {
  constructor() {
    this.collection = [];
  }

  /**
   * Busca entidades en la colección.
   * @param {object} query - Objeto de consulta para filtrar.
   * @returns {Promise<Array<object>>} Una promesa que resuelve con un array de entidades encontradas.
   */
  async find(query = {}) {
    if (Object.keys(query).length === 0) {
      return [...this.collection];
    }
    return this.collection.filter(item => {
      return Object.entries(query).every(([key, value]) => item[key] === value);
    });
  }

  /**
   * Guarda una nueva entidad en la colección.
   * @param {object} entity - La entidad a guardar.
   * @returns {Promise<object>} Una promesa que resuelve con la entidad guardada, incluyendo su ID.
   */
  async save(entity) {
    const newRecord = {
      id: entity.id || `res_${Date.now()}_${Math.floor(Math.random() * 1000)}`,
      ...entity
    };
    this.collection.push(newRecord);
    return newRecord;
  }

  /**
   * Elimina entidades de la colección basadas en un query.
   * @param {object} query - Objeto de consulta para filtrar las entidades a eliminar.
   * @returns {Promise<number>} Una promesa que resuelve con la cantidad de entidades eliminadas.
   */
  async delete(query) {
    const initialLength = this.collection.length;
    this.collection = this.collection.filter(item => {
      return !Object.entries(query).every(([key, value]) => item[key] === value);
    });
    return initialLength - this.collection.length;
  }

  /**
   * Actualiza una entidad existente en la colección.
   * @param {string} id - El ID de la entidad a actualizar.
   * @param {object} updates - Un objeto con las propiedades a actualizar.
   * @returns {Promise<object|null>} Una promesa que resuelve con la entidad actualizada o null si no se encontró.
   */
  async update(id, updates) {
    const index = this.collection.findIndex(item => item.id === id);
    if (index === -1) {
      return null;
    }
    this.collection[index] = {
      ...this.collection[index],
      ...updates
    };
    return this.collection[index];
  }
}

module.exports = ResourceRepository;

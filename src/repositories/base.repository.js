class BaseRepository {
  constructor() {
    if (this.constructor === BaseRepository) {
      throw new Error("BaseRepository es una clase abstracta y no puede ser instanciada directamente.");
    }
  }

  find(query) {
    throw new Error("El método 'find' debe ser implementado.");
  }

  findById(id) {
    throw new Error("El método 'findById' debe ser implementado.");
  }

  create(data) {
    throw new Error("El método 'create' debe ser implementado.");
  }
}

module.exports = BaseRepository;

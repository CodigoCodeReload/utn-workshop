class BaseService {
  constructor() {
    if (this.constructor === BaseService) {
      throw new Error("BaseService es una clase abstracta y no puede ser instanciada directamente.");
    }
  }
}

module.exports = BaseService;

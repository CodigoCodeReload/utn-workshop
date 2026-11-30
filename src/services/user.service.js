const BaseService = require('./base.service');

class UserService extends BaseService {
  constructor(userRepository) {
    super();
    this.userRepository = userRepository;
  }

  findAll() {
    return this.userRepository.findActiveUsers();
  }

  findById(id) {
    const user = this.userRepository.findById(id);
    if (!user) {
      const error = new Error('Usuario no encontrado');
      error.statusCode = 404;
      throw error;
    }
    return user;
  }

  create(data) {
    if (!data.username || !data.email) {
      const error = new Error('Username y email son campos requeridos');
      error.statusCode = 400;
      throw error;
    }
    // Aquí se podría añadir lógica adicional antes de crear el usuario, como validación de formato de email, etc.
    return this.userRepository.create(data);
  }

  // Se podría añadir un método para actualizar usuarios, eliminar, etc. según los requerimientos.
}

module.exports = UserService;
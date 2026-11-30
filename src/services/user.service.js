class UserService {
  constructor(userRepository) {
    this.userRepository = userRepository;
  }

  findAll() {
    return this.userRepository.findAll();
  }

  findById(id) {
    return this.userRepository.findById(id);
  }

  create(userData) {
    // Aquí iría lógica de validación y/o transformación de datos si fuera necesario
    return this.userRepository.create(userData);
  }

  update(id, userData) {
    // Aquí iría lógica de validación y/o transformación de datos si fuera necesario
    return this.userRepository.update(id, userData);
  }

  delete(id) {
    return this.userRepository.delete(id);
  }
}

module.exports = UserService;

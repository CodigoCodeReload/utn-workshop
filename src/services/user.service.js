class UserService {
  constructor(userRepository) {
    this.userRepository = userRepository;
  }

  async getUsers() {
    return await this.userRepository.findAll();
  }

  async getUserById(id) {
    const user = await this.userRepository.findById(id);
    if (!user) {
      const error = new Error('User not found');
      error.statusCode = 404;
      throw error;
    }
    return user;
  }

  async createUser(userData) {
    // Aquí irían validaciones adicionales antes de crear el usuario
    return await this.userRepository.create(userData);
  }
}

module.exports = UserService;

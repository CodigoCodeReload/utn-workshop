class UserService {
  constructor(userRepository) {
    this.userRepository = userRepository;
  }

  findAll() {
    return this.userRepository.findAll();
  }

  create(userData) {
    return this.userRepository.create(userData);
  }
}

module.exports = UserService;

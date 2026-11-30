class UserRepository {
  constructor() {
    // Simulación de base de datos en memoria
    this.users = [
      { id: 1, username: 'testuser', email: 'test@example.com' },
      { id: 2, username: 'anotheruser', email: 'another@example.com' }
    ];
    this.nextId = 3;
  }

  async findAll() {
    return this.users;
  }

  async findById(id) {
    return this.users.find(user => user.id === parseInt(id));
  }

  async create(userData) {
    const newUser = {
      id: this.nextId++, 
      ...userData
    };
    this.users.push(newUser);
    return newUser;
  }
}

module.exports = UserRepository;

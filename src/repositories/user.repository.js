class UserRepository {
  constructor() {
    this.users = [
      { id: 1, username: 'admin', email: 'admin@example.com' },
      { id: 2, username: 'user', email: 'user@example.com' }
    ];
    this.nextId = 3;
  }

  findAll() {
    return [...this.users];
  }

  create(userData) {
    const newUser = {
      id: this.nextId++,
      ...userData
    };
    this.users.push(newUser);
    return newUser;
  }
}

module.exports = UserRepository;

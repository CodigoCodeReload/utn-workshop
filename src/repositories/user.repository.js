const BaseRepository = require('./base.repository');
const UserModel = require('../models/user.model');

class UserRepository extends BaseRepository {
  constructor() {
    super();
    // Base de datos en memoria para propósitos de demostración
    this.users = [
      new UserModel({ id: '1', username: 'admin', email: 'admin@example.com' }),
      new UserModel({ id: '2', username: 'john_doe', email: 'john@example.com' })
    ];
  }

  find(query = {}) {
    return this.users.filter(user => {
      return Object.keys(query).every(key => user[key] === query[key]);
    });
  }

  findById(id) {
    return this.users.find(user => user.id === id) || null;
  }

  create(data) {
    const newUser = new UserModel({
      id: String(this.users.length + 1),
      username: data.username,
      email: data.email
    });
    this.users.push(newUser);
    return newUser;
  }

  findActiveUsers() {
    return this.users;
  }
}

module.exports = UserRepository;

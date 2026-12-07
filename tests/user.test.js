const test = require('node.test');
const assert = require('assert');
const UserRepository = require('../src/repositories/user.repository');
const UserService = require('../src/services/user.service');

test('UserService - findAll debe retornar lista de usuarios iniciales', () => {
  const repo = new UserRepository();
  const service = new UserService(repo);

  const users = service.findAll();
  assert.strictEqual(users.length, 2);
  assert.strictEqual(users[0].username, 'admin');
});

test('UserService - create debe añadir un nuevo usuario', () => {
  const repo = new UserRepository();
  const service = new UserService(repo);

  const newUser = service.create({ username: 'alice', email: 'alice@example.com' });
  assert.strictEqual(newUser.username, 'alice');
  assert.strictEqual(service.findAll().length, 3);
});

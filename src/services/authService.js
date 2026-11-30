const users = [
  { id: 1, username: 'admin', password: 'password123' },
  { id: 2, username: 'user', password: 'password456' }
];

function validateCredentials(username, password) {
  return users.find(user => user.username === username && user.password === password);
}

function generateToken(user) {
  // En una implementación real, se usaría una librería como jsonwebtoken
  // y se incluiría información del usuario y expiración.
  return `fake-jwt-token-for-${user.username}-${Date.now()}`;
}

module.exports = {
  validateCredentials,
  generateToken
};

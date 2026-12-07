const jwt = require('jsonwebtoken');

const SECRET_KEY = process.env.JWT_SECRET || 'secret-key-taller';

function validateCredentials(username, password) {
  // Simulación de verificación contra BD
  if (username === 'admin' && password === 'admin123') {
    return { id: 1, username: 'admin', role: 'admin' };
  }
  return null;
}

function generateToken(user) {
  return jwt.sign({ id: user.id, username: user.username }, SECRET_KEY, {
    expiresIn: '1h'
  });
}

function verifyToken(token) {
  try {
    return jwt.verify(token, SECRET_KEY);
  } catch (error) {
    console.error('Token verification failed:', error.message);
    return null; // O lanzar un error específico si se prefiere
  }
}

module.exports = {
  validateCredentials,
  generateToken,
  verifyToken
};

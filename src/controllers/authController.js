const authService = require('../services/authService');

function login(req, res) {
  const { username, password } = req.body;

  if (!username || !password) {
    return res.status(400).json({ error: 'Usuario y contraseña requeridos' });
  }

  const user = authService.validateCredentials(username, password);
  if (!user) {
    return res.status(401).json({ error: 'Credenciales inválidas' });
  }

  const token = authService.generateToken(user);
  return res.status(200).json({ token });
}

module.exports = { login };

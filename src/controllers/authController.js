const login = (req, res) => {
  // Lógica de autenticación aquí
  // Por ahora, solo respondemos con un mensaje de éxito
  res.status(200).json({ message: 'Login successful' });
};

module.exports = {
  login
};

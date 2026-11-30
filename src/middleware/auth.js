const authMiddleware = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (token == null) {
    return res.sendStatus(401); // No autorizado
  }

  // Aquí iría la lógica real de verificación del token (ej. JWT)
  // Por ahora, asumimos que cualquier token es válido para el desarrollo inicial
  // En un entorno real, deberías verificar la firma, expiración, etc.
  console.log('Token recibido:', token);
  // Simulación: Si el token es 'valid-token', permitimos el acceso
  if (token === 'valid-token') {
    next(); // Continuar con la siguiente middleware o ruta
  } else {
    res.sendStatus(403); // Prohibido (token inválido o expirado)
  }
};

module.exports = authMiddleware;
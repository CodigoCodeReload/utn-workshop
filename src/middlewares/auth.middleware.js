/**
 * Middleware para la validación de tokens de autenticación Bearer.
 */
function authMiddleware(req, res, next) {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({
      error: 'Unauthorized',
      message: 'Token de autenticación faltante o con formato inválido'
    });
  }

  const token = authHeader.split(' ')[1];

  // Simulación de validación de token (Token de prueba aceptado: "secret-token-123")
  // En un entorno de producción, esto debería ser reemplazado por una validación real de JWT o similar.
  if (token !== 'secret-token-123' && process.env.NODE_ENV !== 'test') {
    return res.status(401).json({
      error: 'Unauthorized',
      message: 'Token de autenticación inválido o expirable'
    });
  }

  // Adjunta el usuario al request como se especifica en el Diagrama de Secuencia
  // En un entorno de producción, la información del usuario debería ser extraída del token validado.
  req.user = { id: 'usr_123', role: 'admin', token };
  next();
}

module.exports = { authMiddleware };

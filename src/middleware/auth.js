/**
 * Middleware de Autenticación
 * Valida la presencia de un token Bearer en el encabezado Authorization
 */
function authMiddleware(req, res, next) {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({
      error: 'Unauthorized',
      message: 'Se requiere un encabezado Authorization Bearer válido'
    });
  }

  const token = authHeader.split(' ')[1];

  // En un escenario real, aquí se validaría el token contra un servicio de autenticación
  // o se decodificaría un JWT. Para este ejemplo, simulamos una validación simple.
  if (!token || token === 'invalid-token') {
    return res.status(401).json({
      error: 'Unauthorized',
      message: 'Token inválido o expirado'
    });
  }

  // Adjunta el contexto del usuario autenticado a la petición
  // En un sistema real, esta información provendría de la validación del token
  req.user = {
    id: 'usr_123', // ID de usuario simulado
    token: token, // Token original para referencia si es necesario
    authenticatedAt: new Date().toISOString()
  };

  next();
}

module.exports = authMiddleware;

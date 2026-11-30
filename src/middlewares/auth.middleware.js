const jwt = require('jsonwebtoken');

const SECRET_KEY = process.env.JWT_SECRET || 'secret_key_demo';

class AuthMiddleware {
  static authenticate(req, res, next) {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({
        success: false,
        error: 'Acceso no autorizado: Token no proporcionado'
      });
    }

    const token = authHeader.split(' ')[1];

    try {
      const decoded = jwt.verify(token, SECRET_KEY);
      req.user = decoded;
      next();
    } catch (err) {
      return res.status(401).json({
        success: false,
        error: 'Acceso no autorizado: Token inválido o expirado'
      });
    }
  }

  static authorize(roles = []) {
    return (req, res, next) => {
      if (!req.user || (roles.length && !roles.includes(req.user.role))) {
        return res.status(403).json({
          success: false,
          error: 'Acceso prohibido: Permisos insuficientes'
        });
      }
      next();
    };
  }
}

module.exports = AuthMiddleware;

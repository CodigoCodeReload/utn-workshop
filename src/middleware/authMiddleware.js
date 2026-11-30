const jwt = require('jsonwebtoken');

// Clave secreta para firmar y verificar tokens (debería estar en variables de entorno)
const JWT_SECRET = process.env.JWT_SECRET || 'supersecretkey';

function authenticateToken(req, res, next) {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1]; // Bearer TOKEN

  if (token == null) {
    return res.status(401).json({ message: 'No se proporcionó token de autenticación.' }); // Si no hay token
  }

  jwt.verify(token, JWT_SECRET, (err, user) => {
    if (err) {
      console.error('Error de verificación de token:', err.message);
      return res.status(403).json({ message: 'Token inválido o expirado.' }); // Si el token es inválido
    }

    // Opcional: Adjuntar la información del usuario decodificado a la solicitud
    // Esto puede ser útil para autorizaciones basadas en roles o IDs de usuario
    req.user = user;
    next(); // Continúa hacia la siguiente ruta o middleware
  });
}

module.exports = authenticateToken;

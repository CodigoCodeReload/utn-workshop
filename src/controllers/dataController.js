const dataService = require('../services/dataService');

/**
 * @description Obtiene datos protegidos para el usuario autenticado.
 * @param {object} req - Objeto de solicitud Express.
 * @param {object} res - Objeto de respuesta Express.
 */
function getData(req, res) {
  try {
    // Asumiendo que req.user está disponible debido a la autenticación previa.
    const userId = req.user.id; // O la propiedad que identifique al usuario.
    const data = dataService.getProtectedData(userId);
    res.status(200).json({ data });
  } catch (error) {
    console.error('Error fetching protected data:', error);
    // Manejo de errores más específico podría ser necesario dependiendo de dataService.
    res.status(500).json({ message: 'Error interno del servidor al obtener datos.' });
  }
}

module.exports = {
  getData
};
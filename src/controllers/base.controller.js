/**
 * Clase Abstracta BaseController
 */
class BaseController {
  /**
   * Envía una respuesta HTTP exitosa estandarizada
   */
  sendResponse(res, status, data) {
    return res.status(status).json({
      success: true,
      data
    });
  }

  /**
   * Envía una respuesta de error estandarizada
   */
  sendError(res, error) {
    const statusCode = error.statusCode || 500;
    return res.status(statusCode).json({
      success: false,
      error: error.name || 'InternalServerError',
      message: error.message || 'Ha ocurrido un error inesperado'
    });
  }
}

module.exports = BaseController;

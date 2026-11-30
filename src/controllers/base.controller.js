class BaseController {
  constructor() {
    if (this.constructor === BaseController) {
      throw new Error("BaseController es una clase abstracta y no puede ser instanciada directamente.");
    }
  }

  sendResponse(res, statusCode, data) {
    return res.status(statusCode).json({
      success: true,
      data
    });
  }

  sendError(res, error) {
    const statusCode = error.statusCode || 500;
    return res.status(statusCode).json({
      success: false,
      error: error.message || 'Error interno del servidor'
    });
  }
}

module.exports = BaseController;

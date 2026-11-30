const BaseController = require('./base.controller');

class ResourceController extends BaseController {
  constructor(resourceService) {
    super();
    this.resourceService = resourceService;
  }

  /**
   * Manejador de la creación de un nuevo recurso (POST /api/resources)
   */
  handleCreateRequest = async (req, res) => {
    try {
      const payload = req.body;
      if (!payload || Object.keys(payload).length === 0) {
        const error = new Error('El cuerpo de la solicitud no puede estar vacío');
        error.statusCode = 400;
        throw error;
      }

      const result = await this.resourceService.processData(payload, req.user);
      return this.sendResponse(res, 201, result);
    } catch (error) {
      return this.sendError(res, error);
    }
  };

  /**
   * Manejador para obtener todos los recursos (GET /api/resources)
   */
  handleGetAllRequest = async (req, res) => {
    try {
      const results = await this.resourceService.findAll();
      return this.sendResponse(res, 200, results);
    } catch (error) {
      return this.sendError(res, error);
    }
  };

  /**
   * Manejador para obtener un recurso por ID (GET /api/resources/:id)
   */
  handleGetByIdRequest = async (req, res) => {
    try {
      const { id } = req.params;
      const result = await this.resourceService.findById(id);
      if (!result) {
        const error = new Error(`Recurso con ID '${id}' no encontrado`);
        error.statusCode = 404;
        throw error;
      }
      return this.sendResponse(res, 200, result);
    } catch (error) {
      return this.sendError(res, error);
    }
  };

  /**
   * Manejador para actualizar un recurso por ID (PUT /api/resources/:id)
   */
  handleUpdateRequest = async (req, res) => {
    try {
      const { id } = req.params;
      const payload = req.body;
      if (!payload || Object.keys(payload).length === 0) {
        const error = new Error('El cuerpo de la solicitud no puede estar vacío');
        error.statusCode = 400;
        throw error;
      }
      const result = await this.resourceService.update(id, payload, req.user);
      if (!result) {
        const error = new Error(`Recurso con ID '${id}' no encontrado`);
        error.statusCode = 404;
        throw error;
      }
      return this.sendResponse(res, 200, result);
    } catch (error) {
      return this.sendError(res, error);
    }
  };

  /**
   * Manejador para eliminar un recurso por ID (DELETE /api/resources/:id)
   */
  handleDeleteRequest = async (req, res) => {
    try {
      const { id } = req.params;
      const result = await this.resourceService.delete(id, req.user);
      if (!result) {
        const error = new Error(`Recurso con ID '${id}' no encontrado`);
        error.statusCode = 404;
        throw error;
      }
      return this.sendResponse(res, 204);
    } catch (error) {
      return this.sendError(res, error);
    }
  };
}

module.exports = ResourceController;

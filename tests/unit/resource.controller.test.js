const ResourceController = require('../../src/controllers/resource.controller');

// Mock del servicio
const mockResourceService = {
  processData: jest.fn(),
  findAll: jest.fn(),
  findById: jest.fn(),
  update: jest.fn(),
  delete: jest.fn()
};

// Mock de las respuestas Express
const mockResponse = {
  status: jest.fn(() => mockResponse),
  json: jest.fn(),
  send: jest.fn(),
  sendStatus: jest.fn()
};

// Mock de las solicitudes Express
const mockRequest = (body = {}, params = {}, user = {}) => ({
  body,
  params,
  user
});

describe('ResourceController', () => {
  let controller;

  beforeEach(() => {
    // Reiniciar mocks antes de cada test
    jest.clearAllMocks();
    controller = new ResourceController(mockResourceService);
  });

  describe('handleCreateRequest', () => {
    it('debería crear un recurso y retornar 201', async () => {
      const mockPayload = { name: 'Test Resource' };
      const mockResult = { id: 1, ...mockPayload };
      mockResourceService.processData.mockResolvedValue(mockResult);

      const req = mockRequest(mockPayload, {}, { id: 'user123' });
      await controller.handleCreateRequest(req, mockResponse);

      expect(mockResourceService.processData).toHaveBeenCalledWith(mockPayload, req.user);
      expect(mockResponse.status).toHaveBeenCalledWith(201);
      expect(mockResponse.json).toHaveBeenCalledWith(mockResult);
    });

    it('debería retornar 400 si el cuerpo de la solicitud está vacío', async () => {
      const req = mockRequest({}, {}, {});
      await controller.handleCreateRequest(req, mockResponse);

      expect(mockResourceService.processData).not.toHaveBeenCalled();
      expect(mockResponse.status).toHaveBeenCalledWith(400);
      expect(mockResponse.json).toHaveBeenCalledWith(expect.objectContaining({ message: 'El cuerpo de la solicitud no puede estar vacío' }));
    });

    it('debería manejar errores del servicio', async () => {
      const mockError = new Error('Error del servicio');
      mockError.statusCode = 500;
      mockResourceService.processData.mockRejectedValue(mockError);

      const req = mockRequest({ name: 'Test Resource' }, {}, {});
      await controller.handleCreateRequest(req, mockResponse);

      expect(mockResourceService.processData).toHaveBeenCalled();
      expect(mockResponse.status).toHaveBeenCalledWith(500);
      expect(mockResponse.json).toHaveBeenCalledWith(expect.objectContaining({ message: 'Error del servicio' }));
    });
  });

  describe('handleGetAllRequest', () => {
    it('debería obtener todos los recursos y retornar 200', async () => {
      const mockResults = [{ id: 1, name: 'Resource 1' }, { id: 2, name: 'Resource 2' }];
      mockResourceService.findAll.mockResolvedValue(mockResults);

      const req = mockRequest();
      await controller.handleGetAllRequest(req, mockResponse);

      expect(mockResourceService.findAll).toHaveBeenCalled();
      expect(mockResponse.status).toHaveBeenCalledWith(200);
      expect(mockResponse.json).toHaveBeenCalledWith(mockResults);
    });

    it('debería manejar errores del servicio', async () => {
      const mockError = new Error('Error al obtener recursos');
      mockError.statusCode = 500;
      mockResourceService.findAll.mockRejectedValue(mockError);

      const req = mockRequest();
      await controller.handleGetAllRequest(req, mockResponse);

      expect(mockResourceService.findAll).toHaveBeenCalled();
      expect(mockResponse.status).toHaveBeenCalledWith(500);
      expect(mockResponse.json).toHaveBeenCalledWith(expect.objectContaining({ message: 'Error al obtener recursos' }));
    });
  });

  describe('handleGetByIdRequest', () => {
    it('debería obtener un recurso por ID y retornar 200', async () => {
      const resourceId = '1';
      const mockResult = { id: resourceId, name: 'Specific Resource' };
      mockResourceService.findById.mockResolvedValue(mockResult);

      const req = mockRequest({}, { id: resourceId });
      await controller.handleGetByIdRequest(req, mockResponse);

      expect(mockResourceService.findById).toHaveBeenCalledWith(resourceId);
      expect(mockResponse.status).toHaveBeenCalledWith(200);
      expect(mockResponse.json).toHaveBeenCalledWith(mockResult);
    });

    it('debería retornar 404 si el recurso no es encontrado', async () => {
      const resourceId = '999';
      mockResourceService.findById.mockResolvedValue(null);

      const req = mockRequest({}, { id: resourceId });
      await controller.handleGetByIdRequest(req, mockResponse);

      expect(mockResourceService.findById).toHaveBeenCalledWith(resourceId);
      expect(mockResponse.status).toHaveBeenCalledWith(404);
      expect(mockResponse.json).toHaveBeenCalledWith(expect.objectContaining({ message: `Recurso con ID '${resourceId}' no encontrado` }));
    });

    it('debería manejar errores del servicio', async () => {
      const resourceId = '1';
      const mockError = new Error('Error al buscar por ID');
      mockError.statusCode = 500;
      mockResourceService.findById.mockRejectedValue(mockError);

      const req = mockRequest({}, { id: resourceId });
      await controller.handleGetByIdRequest(req, mockResponse);

      expect(mockResourceService.findById).toHaveBeenCalledWith(resourceId);
      expect(mockResponse.status).toHaveBeenCalledWith(500);
      expect(mockResponse.json).toHaveBeenCalledWith(expect.objectContaining({ message: 'Error al buscar por ID' }));
    });
  });

  describe('handleUpdateRequest', () => {
    it('debería actualizar un recurso por ID y retornar 200', async () => {
      const resourceId = '1';
      const mockPayload = { name: 'Updated Resource' };
      const mockResult = { id: resourceId, ...mockPayload };
      mockResourceService.update.mockResolvedValue(mockResult);

      const req = mockRequest(mockPayload, { id: resourceId }, { id: 'user123' });
      await controller.handleUpdateRequest(req, mockResponse);

      expect(mockResourceService.update).toHaveBeenCalledWith(resourceId, mockPayload, req.user);
      expect(mockResponse.status).toHaveBeenCalledWith(200);
      expect(mockResponse.json).toHaveBeenCalledWith(mockResult);
    });

    it('debería retornar 400 si el cuerpo de la solicitud está vacío', async () => {
      const resourceId = '1';
      const req = mockRequest({}, { id: resourceId });
      await controller.handleUpdateRequest(req, mockResponse);

      expect(mockResourceService.update).not.toHaveBeenCalled();
      expect(mockResponse.status).toHaveBeenCalledWith(400);
      expect(mockResponse.json).toHaveBeenCalledWith(expect.objectContaining({ message: 'El cuerpo de la solicitud no puede estar vacío' }));
    });

    it('debería retornar 404 si el recurso no es encontrado', async () => {
      const resourceId = '999';
      const mockPayload = { name: 'Update Attempt' };
      mockResourceService.update.mockResolvedValue(null);

      const req = mockRequest(mockPayload, { id: resourceId }, { id: 'user123' });
      await controller.handleUpdateRequest(req, mockResponse);

      expect(mockResourceService.update).toHaveBeenCalledWith(resourceId, mockPayload, req.user);
      expect(mockResponse.status).toHaveBeenCalledWith(404);
      expect(mockResponse.json).toHaveBeenCalledWith(expect.objectContaining({ message: `Recurso con ID '${resourceId}' no encontrado` }));
    });

    it('debería manejar errores del servicio', async () => {
      const resourceId = '1';
      const mockPayload = { name: 'Update Attempt' };
      const mockError = new Error('Error al actualizar');
      mockError.statusCode = 500;
      mockResourceService.update.mockRejectedValue(mockError);

      const req = mockRequest(mockPayload, { id: resourceId }, { id: 'user123' });
      await controller.handleUpdateRequest(req, mockResponse);

      expect(mockResourceService.update).toHaveBeenCalledWith(resourceId, mockPayload, req.user);
      expect(mockResponse.status).toHaveBeenCalledWith(500);
      expect(mockResponse.json).toHaveBeenCalledWith(expect.objectContaining({ message: 'Error al actualizar' }));
    });
  });

  describe('handleDeleteRequest', () => {
    it('debería eliminar un recurso por ID y retornar 204', async () => {
      const resourceId = '1';
      mockResourceService.delete.mockResolvedValue(true);

      const req = mockRequest({}, { id: resourceId }, { id: 'user123' });
      await controller.handleDeleteRequest(req, mockResponse);

      expect(mockResourceService.delete).toHaveBeenCalledWith(resourceId, req.user);
      expect(mockResponse.sendStatus).toHaveBeenCalledWith(204);
    });

    it('debería retornar 404 si el recurso no es encontrado', async () => {
      const resourceId = '999';
      mockResourceService.delete.mockResolvedValue(null);

      const req = mockRequest({}, { id: resourceId }, { id: 'user123' });
      await controller.handleDeleteRequest(req, mockResponse);

      expect(mockResourceService.delete).toHaveBeenCalledWith(resourceId, req.user);
      expect(mockResponse.status).toHaveBeenCalledWith(404);
      expect(mockResponse.json).toHaveBeenCalledWith(expect.objectContaining({ message: `Recurso con ID '${resourceId}' no encontrado` }));
    });

    it('debería manejar errores del servicio', async () => {
      const resourceId = '1';
      const mockError = new Error('Error al eliminar');
      mockError.statusCode = 500;
      mockResourceService.delete.mockRejectedValue(mockError);

      const req = mockRequest({}, { id: resourceId }, { id: 'user123' });
      await controller.handleDeleteRequest(req, mockResponse);

      expect(mockResourceService.delete).toHaveBeenCalledWith(resourceId, req.user);
      expect(mockResponse.status).toHaveBeenCalledWith(500);
      expect(mockResponse.json).toHaveBeenCalledWith(expect.objectContaining({ message: 'Error al eliminar' }));
    });
  });
});

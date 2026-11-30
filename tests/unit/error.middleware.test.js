const ErrorMiddleware = require('../../src/middlewares/error.middleware');

describe('ErrorMiddleware', () => {
  let mockRequest;
  let mockResponse;
  let mockNext;

  beforeEach(() => {
    mockRequest = {};
    mockResponse = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn()
    };
    mockNext = jest.fn();
    process.env.NODE_ENV = 'production'; // Simular entorno de producción por defecto
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('debería manejar un error con statusCode y message definidos', () => {
    const error = {
      statusCode: 400,
      message: 'Bad Request'
    };
    ErrorMiddleware.handleError(error, mockRequest, mockResponse, mockNext);

    expect(mockResponse.status).toHaveBeenCalledWith(400);
    expect(mockResponse.json).toHaveBeenCalledWith({
      success: false,
      error: 'Bad Request'
    });
    expect(mockNext).not.toHaveBeenCalled();
  });

  it('debería manejar un error sin statusCode (usar 500)', () => {
    const error = {
      message: 'Internal Server Error'
    };
    ErrorMiddleware.handleError(error, mockRequest, mockResponse, mockNext);

    expect(mockResponse.status).toHaveBeenCalledWith(500);
    expect(mockResponse.json).toHaveBeenCalledWith({
      success: false,
      error: 'Internal Server Error'
    });
    expect(mockNext).not.toHaveBeenCalled();
  });

  it('debería manejar un error sin message (usar mensaje por defecto)', () => {
    const error = {
      statusCode: 404
    };
    ErrorMiddleware.handleError(error, mockRequest, mockResponse, mockNext);

    expect(mockResponse.status).toHaveBeenCalledWith(404);
    expect(mockResponse.json).toHaveBeenCalledWith({
      success: false,
      error: 'Error interno del servidor'
    });
    expect(mockNext).not.toHaveBeenCalled();
  });

  it('debería manejar un error sin statusCode ni message', () => {
    const error = new Error();
    ErrorMiddleware.handleError(error, mockRequest, mockResponse, mockNext);

    expect(mockResponse.status).toHaveBeenCalledWith(500);
    expect(mockResponse.json).toHaveBeenCalledWith({
      success: false,
      error: 'Error interno del servidor'
    });
    expect(mockNext).not.toHaveBeenCalled();
  });

  it('debería incluir el stack trace en modo development', () => {
    process.env.NODE_ENV = 'development';
    const error = {
      statusCode: 400,
      message: 'Bad Request',
      stack: 'Error: Bad Request\n    at ...'
    };
    ErrorMiddleware.handleError(error, mockRequest, mockResponse, mockNext);

    expect(mockResponse.status).toHaveBeenCalledWith(400);
    expect(mockResponse.json).toHaveBeenCalledWith({
      success: false,
      error: 'Bad Request',
      stack: 'Error: Bad Request\n    at ...'
    });
    expect(mockNext).not.toHaveBeenCalled();
  });
});

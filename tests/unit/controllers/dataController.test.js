const request = require('supertest');
const express = require('express');
const dataController = require('../../../src/controllers/dataController');
const dataService = require('../../../src/services/dataService');

// Mock del servicio para aislar las pruebas del controlador
jest.mock('../../../src/services/dataService');

const app = express();
app.use(express.json());

// Middleware de autenticación simulado (asume que req.user está presente)
app.use((req, res, next) => {
  // Simula un usuario autenticado para las pruebas
  req.user = { id: 'testUser123', name: 'Test User' };
  next();
});

// Definir la ruta que usa el controlador
app.get('/api/data', dataController.getData);

describe('Data Controller', () => {
  beforeEach(() => {
    // Limpiar mocks antes de cada prueba
    jest.clearAllMocks();
  });

  describe('getData', () => {
    test('debería devolver datos protegidos si el usuario está autenticado y el servicio tiene éxito', async () => {
      const mockProtectedData = { id: 'testUser123', sensitiveInfo: 'secret' };
      dataService.getProtectedData.mockReturnValue(mockProtectedData);

      const response = await request(app).get('/api/data');

      expect(response.status).toBe(200);
      expect(response.body).toEqual({ data: mockProtectedData });
      expect(dataService.getProtectedData).toHaveBeenCalledTimes(1);
      expect(dataService.getProtectedData).toHaveBeenCalledWith('testUser123');
    });

    test('debería devolver un error 500 si el servicio falla', async () => {
      const errorMessage = 'Database connection error';
      dataService.getProtectedData.mockImplementation(() => {
        throw new Error(errorMessage);
      });

      const response = await request(app).get('/api/data');

      expect(response.status).toBe(500);
      expect(response.body).toHaveProperty('message', 'Error interno del servidor al obtener datos.');
      expect(dataService.getProtectedData).toHaveBeenCalledTimes(1);
      expect(dataService.getProtectedData).toHaveBeenCalledWith('testUser123');
    });

    test('debería manejar el caso donde req.user no está definido (aunque el middleware debería prevenirlo)', async () => {
      // Forzamos la ausencia de req.user para esta prueba específica
      app._router.stack[1].handle = (req, res, next) => { next(); }; // Elimina el middleware de auth simulado
      const response = await request(app).get('/api/data');

      // Esperamos un error 500 ya que el servicio probablemente fallará sin userId
      expect(response.status).toBe(500);
      expect(response.body).toHaveProperty('message', 'Error interno del servidor al obtener datos.');
      expect(dataService.getProtectedData).toHaveBeenCalledTimes(1);
      // El servicio debería ser llamado con undefined o null si req.user.id no existe
      expect(dataService.getProtectedData).toHaveBeenCalledWith(undefined);
    });
  });
});

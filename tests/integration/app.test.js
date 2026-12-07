const request = require('supertest');
const app = require('../../src/app');

describe('App Integration Tests', () => {
  it('Debería responder con 200 OK a una solicitud GET a la raíz', async () => {
    const response = await request(app).get('/');
    expect(response.statusCode).toBe(200);
  });

  it('Debería responder con 404 para una ruta no encontrada', async () => {
    const response = await request(app).get('/ruta-inexistente');
    expect(response.statusCode).toBe(404);
  });

  it('Debería manejar errores 500 correctamente', async () => {
    // Simular un error en una ruta (esto requeriría una ruta de prueba específica)
    // Por ahora, probamos el middleware de manejo de errores general
    app.get('/test-error', (req, res, next) => {
      const error = new Error('Error de prueba');
      error.status = 500;
      next(error);
    });
    const response = await request(app).get('/test-error');
    expect(response.statusCode).toBe(500);
    expect(response.text).toContain('¡Algo salió mal!');
  });
});

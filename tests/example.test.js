const request = require('supertest');
const app = require('../src/index'); // Asumiendo que src/index.js exporta la app Express

describe('Pruebas de API', () => {
  it('Debería responder con un saludo en la ruta principal', async () => {
    const response = await request(app).get('/');
    expect(response.statusCode).toBe(200);
    expect(response.text).toContain('API de Citas y Reparaciones de Vehículos');
  });

  // Aquí se agregarían más tests de aceptación a medida que se implementan las funcionalidades.
});

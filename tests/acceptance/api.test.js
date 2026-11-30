const request = require('supertest');
const server = require('../../src/server');

describe('API de Taller Mecánico - Pruebas de Aceptación', () => {
  let app;

  beforeAll(() => {
    app = server;
  });

  afterAll(() => {
    // Cerrar el servidor después de todas las pruebas
    // Esto es importante para evitar que las pruebas se queden colgadas
    // En un entorno real, podrías necesitar una estrategia más robusta
    // para manejar el ciclo de vida del servidor.
    // Por ahora, asumimos que el servidor se detendrá automáticamente
    // o que el proceso de prueba lo hará.
  });

  test('Debería responder con un saludo en la ruta principal', async () => {
    const response = await request(app).get('/');
    expect(response.statusCode).toBe(200);
    expect(response.text).toBe('API del Taller Mecánico');
  });

  // Aquí se añadirían más tests de aceptación para las diferentes funcionalidades:
  // - Reserva de citas
  // - Consulta de estado
  // - Notificaciones
});

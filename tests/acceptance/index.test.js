const request = require('supertest');
const Application = require('../../src/index');

describe('Application', () => {
  let appInstance;
  let server;

  beforeAll(() => {
    appInstance = new Application(0); // Puerto 0 para que el sistema asigne uno libre
    server = appInstance.server;
  });

  afterAll((done) => {
    if (server) {
      server.close(done);
    } else {
      done();
    }
  });

  it('should start and listen on a port', async () => {
    appInstance.start();
    const port = server.address().port;
    expect(port).toBeGreaterThan(0);

    // Test básico de la ruta raíz
    const response = await request(`http://localhost:${port}`).get('/');
    expect(response.statusCode).toBe(200);
    expect(response.text).toContain('API de Taller Mecánico');
  });

  it('should stop the server', async () => {
    appInstance.start();
    const port = server.address().port;
    await new Promise(resolve => setTimeout(resolve, 100)); // Dar tiempo a que el servidor inicie
    appInstance.stop();
    // Intentar hacer una petición después de detener el servidor
    // Esto debería fallar o dar un error de conexión
    try {
      await request(`http://localhost:${port}`).get('/');
      // Si llega aquí, el servidor no se detuvo correctamente
      fail('Server should not be listening after stop()');
    } catch (error) {
      // Esperamos un error de conexión
      expect(error.code).toBe('ECONNREFUSED');
    }
  });
});

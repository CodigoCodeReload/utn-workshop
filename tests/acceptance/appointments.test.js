const request = require('supertest');
const app = require('../../src/app');

describe('API de Citas - Rutas Protegidas', () => {
  const validToken = 'Bearer secret-token-123';
  const invalidToken = 'Bearer wrong-token';

  describe('POST /api/appointments', () => {
    it('debería permitir la creación de una cita con token válido', async () => {
      const response = await request(app)
        .post('/api/appointments')
        .set('Authorization', validToken)
        .send({ service: 'Revisión', date: '2023-11-15', time: '14:00' });
      expect(response.status).toBe(201);
      expect(response.body).toHaveProperty('message', 'Cita creada exitosamente');
    });

    it('debería rechazar la creación de una cita sin token', async () => {
      const response = await request(app)
        .post('/api/appointments')
        .send({ service: 'Revisión', date: '2023-11-15', time: '14:00' });
      expect(response.status).toBe(401);
    });

    it('debería rechazar la creación de una cita con token inválido', async () => {
      const response = await request(app)
        .post('/api/appointments')
        .set('Authorization', invalidToken)
        .send({ service: 'Revisión', date: '2023-11-15', time: '14:00' });
      expect(response.status).toBe(401);
    });
  });

  describe('GET /api/appointments', () => {
    it('debería obtener las citas con token válido', async () => {
      const response = await request(app)
        .get('/api/appointments')
        .set('Authorization', validToken);
      expect(response.status).toBe(200);
      expect(Array.isArray(response.body)).toBe(true);
    });

    it('debería rechazar la obtención de citas sin token', async () => {
      const response = await request(app)
        .get('/api/appointments');
      expect(response.status).toBe(401);
    });

    it('debería rechazar la obtención de citas con token inválido', async () => {
      const response = await request(app)
        .get('/api/appointments')
        .set('Authorization', invalidToken);
      expect(response.status).toBe(401);
    });
  });
});

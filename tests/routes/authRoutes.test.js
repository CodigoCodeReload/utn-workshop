const request = require('supertest');
const express = require('express');
const authRoutes = require('../../src/routes/authRoutes');

const app = express();
app.use(express.json());
app.use('/auth', authRoutes);

describe('Auth Routes', () => {
  describe('POST /auth/login', () => {
    it('should return 200 OK for successful login', async () => {
      const res = await request(app)
        .post('/auth/login')
        .send({ username: 'testuser', password: 'password123' });
      expect(res.statusCode).toEqual(200);
      expect(res.body).toHaveProperty('message', 'Login successful');
    });

    // Se podrían agregar más tests para casos de error (credenciales inválidas, etc.)
  });
});

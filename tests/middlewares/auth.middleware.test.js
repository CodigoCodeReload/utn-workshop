const request = require('supertest');
const express = require('express');
const { authMiddleware } = require('../../src/middlewares/auth.middleware');

const app = express();
app.use(express.json());

// Ruta de prueba que utiliza el middleware de autenticación
app.get('/protected', authMiddleware, (req, res) => {
  res.status(200).json({ message: 'Acceso concedido', user: req.user });
});

describe('authMiddleware', () => {
  it('debería permitir el acceso si el token es válido', async () => {
    const response = await request(app)
      .get('/protected')
      .set('Authorization', 'Bearer secret-token-123');
    expect(response.status).toBe(200);
    expect(response.body.message).toBe('Acceso concedido');
    expect(response.body.user).toHaveProperty('id', 'usr_123');
  });

  it('debería denegar el acceso si el encabezado de autorización falta', async () => {
    const response = await request(app).get('/protected');
    expect(response.status).toBe(401);
    expect(response.body.error).toBe('Unauthorized');
    expect(response.body.message).toBe('Token de autenticación faltante o con formato inválido');
  });

  it('debería denegar el acceso si el formato del encabezado de autorización es incorrecto', async () => {
    const response = await request(app)
      .get('/protected')
      .set('Authorization', 'Basic some-token');
    expect(response.status).toBe(401);
    expect(response.body.error).toBe('Unauthorized');
    expect(response.body.message).toBe('Token de autenticación faltante o con formato inválido');
  });

  it('debería denegar el acceso si el token es inválido', async () => {
    const response = await request(app)
      .get('/protected')
      .set('Authorization', 'Bearer invalid-token');
    expect(response.status).toBe(401);
    expect(response.body.error).toBe('Unauthorized');
    expect(response.body.message).toBe('Token de autenticación inválido o expirable');
  });

  // Prueba para el entorno de test donde se espera que el token sea válido sin importar su valor
  it('debería permitir el acceso en entorno de test con cualquier token Bearer', async () => {
    process.env.NODE_ENV = 'test';
    const response = await request(app)
      .get('/protected')
      .set('Authorization', 'Bearer any-token-in-test-env');
    expect(response.status).toBe(200);
    expect(response.body.message).toBe('Acceso concedido');
    expect(response.body.user).toHaveProperty('id', 'usr_123');
    process.env.NODE_ENV = 'development'; // Restaurar el entorno
  });
});

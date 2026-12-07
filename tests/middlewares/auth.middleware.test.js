const request = require('supertest');
const express = require('express');
const jwt = require('jsonwebtoken');
const AuthMiddleware = require('../../src/middlewares/auth.middleware');

const app = express();
app.use(express.json());

// Mock routes to test middleware
app.get('/protected', AuthMiddleware.authenticate, (req, res) => {
  res.status(200).json({ success: true, user: req.user });
});

app.get('/admin', AuthMiddleware.authenticate, AuthMiddleware.authorize(['admin']), (req, res) => {
  res.status(200).json({ success: true, message: 'Bienvenido Admin' });
});

app.get('/user', AuthMiddleware.authenticate, AuthMiddleware.authorize(['user', 'admin']), (req, res) => {
  res.status(200).json({ success: true, message: 'Bienvenido Usuario' });
});

const SECRET_KEY = process.env.JWT_SECRET || 'secret_key_demo';

describe('AuthMiddleware', () => {
  describe('authenticate', () => {
    it('debería devolver 401 si no hay token', async () => {
      const response = await request(app).get('/protected');
      expect(response.status).toBe(401);
      expect(response.body.error).toBe('Acceso no autorizado: Token no proporcionado');
    });

    it('debería devolver 401 si el token no empieza con Bearer', async () => {
      const response = await request(app).get('/protected').set('Authorization', 'Basic abcdef');
      expect(response.status).toBe(401);
      expect(response.body.error).toBe('Acceso no autorizado: Token no proporcionado');
    });

    it('debería devolver 401 si el token es inválido', async () => {
      const response = await request(app).get('/protected').set('Authorization', 'Bearer invalid_token');
      expect(response.status).toBe(401);
      expect(response.body.error).toBe('Acceso no autorizado: Token inválido o expirado');
    });

    it('debería permitir el acceso si el token es válido', async () => {
      const token = jwt.sign({ userId: 1, role: 'user' }, SECRET_KEY);
      const response = await request(app).get('/protected').set('Authorization', `Bearer ${token}`);
      expect(response.status).toBe(200);
      expect(response.body.success).toBe(true);
      expect(response.body.user).toEqual({ userId: 1, role: 'user' });
    });
  });

  describe('authorize', () => {
    let userToken;
    let adminToken;

    beforeAll(() => {
      userToken = jwt.sign({ userId: 1, role: 'user' }, SECRET_KEY);
      adminToken = jwt.sign({ userId: 2, role: 'admin' }, SECRET_KEY);
    });

    it('debería devolver 403 si el usuario no tiene el rol requerido', async () => {
      const response = await request(app).get('/admin').set('Authorization', `Bearer ${userToken}`);
      expect(response.status).toBe(403);
      expect(response.body.error).toBe('Acceso prohibido: Permisos insuficientes');
    });

    it('debería permitir el acceso si el usuario tiene el rol requerido', async () => {
      const response = await request(app).get('/admin').set('Authorization', `Bearer ${adminToken}`);
      expect(response.status).toBe(200);
      expect(response.body.message).toBe('Bienvenido Admin');
    });

    it('debería permitir el acceso si el usuario tiene alguno de los roles requeridos', async () => {
      const response = await request(app).get('/user').set('Authorization', `Bearer ${userToken}`);
      expect(response.status).toBe(200);
      expect(response.body.message).toBe('Bienvenido Usuario');
    });

    it('debería devolver 403 si el usuario no está autenticado y se intenta autorizar', async () => {
      const response = await request(app).get('/admin'); // No token
      expect(response.status).toBe(401);
    });
  });
});

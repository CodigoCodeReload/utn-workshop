const request = require('supertest');
const express = require('express');
const authService = require('../../src/services/authService');
const authMiddleware = require('../../src/middleware/authMiddleware');

jest.mock('../../src/services/authService');

const app = express();
app.use(express.json());

// Mock route to test middleware
app.get('/protected', authMiddleware.authenticateToken, (req, res) => {
  res.status(200).json({ message: 'Acceso concedido', user: req.user });
});

describe('authMiddleware', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('debería devolver 401 si no hay token', async () => {
    const response = await request(app).get('/protected');
    expect(response.status).toBe(401);
    expect(response.body).toEqual({ error: 'Token de acceso no proporcionado' });
  });

  it('debería devolver 401 si el token es inválido', async () => {
    const invalidToken = 'invalid.token';
    authService.verifyToken.mockImplementation(() => {
      throw new Error('Token inválido o expirado');
    });

    const response = await request(app)
      .get('/protected')
      .set('Authorization', `Bearer ${invalidToken}`);

    expect(response.status).toBe(401);
    expect(response.body).toEqual({ error: 'Token inválido o expirado' });
    expect(authService.verifyToken).toHaveBeenCalledWith(invalidToken);
  });

  it('debería permitir el acceso si el token es válido', async () => {
    const validToken = 'valid.token';
    const mockUser = { id: 'user123', username: 'testuser' };
    authService.verifyToken.mockReturnValue(mockUser);

    const response = await request(app)
      .get('/protected')
      .set('Authorization', `Bearer ${validToken}`);

    expect(response.status).toBe(200);
    expect(response.body).toEqual({ message: 'Acceso concedido', user: mockUser });
    expect(authService.verifyToken).toHaveBeenCalledWith(validToken);
  });
});

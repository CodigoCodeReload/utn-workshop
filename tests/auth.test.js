const request = require('supertest');
const express = require('express');
const authController = require('../src/controllers/authController');
const authService = require('../src/services/authService');

const app = express();
app.use(express.json());

// Mock authService to avoid actual validation/token generation during tests
jest.mock('../src/services/authService');

// Define the route for login
app.post('/login', authController.login);

describe('POST /login', () => {
  beforeEach(() => {
    // Reset mocks before each test
    jest.clearAllMocks();
  });

  it('should return a token for valid credentials', async () => {
    const mockUser = { id: 1, username: 'testuser' };
    authService.validateCredentials.mockReturnValue(mockUser);
    authService.generateToken.mockReturnValue('mock-token');

    const response = await request(app)
      .post('/login')
      .send({ username: 'testuser', password: 'password' });

    expect(response.status).toBe(200);
    expect(response.body).toHaveProperty('token', 'mock-token');
    expect(authService.validateCredentials).toHaveBeenCalledWith('testuser', 'password');
    expect(authService.generateToken).toHaveBeenCalledWith(mockUser);
  });

  it('should return 400 if username is missing', async () => {
    const response = await request(app)
      .post('/login')
      .send({ password: 'password' });

    expect(response.status).toBe(400);
    expect(response.body).toHaveProperty('error', 'Usuario y contraseña requeridos');
  });

  it('should return 400 if password is missing', async () => {
    const response = await request(app)
      .post('/login')
      .send({ username: 'testuser' });

    expect(response.status).toBe(400);
    expect(response.body).toHaveProperty('error', 'Usuario y contraseña requeridos');
  });

  it('should return 401 for invalid credentials', async () => {
    authService.validateCredentials.mockReturnValue(null);

    const response = await request(app)
      .post('/login')
      .send({ username: 'wronguser', password: 'wrongpassword' });

    expect(response.status).toBe(401);
    expect(response.body).toHaveProperty('error', 'Credenciales inválidas');
    expect(authService.validateCredentials).toHaveBeenCalledWith('wronguser', 'wrongpassword');
    expect(authService.generateToken).not.toHaveBeenCalled();
  });
});

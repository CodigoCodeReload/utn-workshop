const request = require('supertest');
const app = require('../src/app'); // Asegúrate de que la ruta sea correcta
const jwt = require('jsonwebtoken');

const JWT_SECRET = process.env.JWT_SECRET || 'supersecretkey';

describe('API Service Tests', () => {
  let token;

  beforeAll(async () => {
    // Registrar un usuario para pruebas
    await request(app)
      .post('/register')
      .send({
        username: 'testuser_api',
        password: 'password123_api'
      });

    // Obtener un token de autenticación
    const loginResponse = await request(app)
      .post('/login')
      .send({
        username: 'testuser_api',
        password: 'password123_api'
      });
    token = loginResponse.body.token;
  });

  it('should return "API Service is running!" for the root path', async () => {
    const response = await request(app).get('/');
    expect(response.statusCode).toBe(200);
    expect(response.text).toBe('API Service is running!');
  });

  it('should return 401 for protected route without token', async () => {
    const response = await request(app).get('/api/protected');
    expect(response.statusCode).toBe(401);
  });

  it('should return 403 for protected route with invalid token', async () => {
    const response = await request(app)
      .get('/api/protected')
      .set('Authorization', 'Bearer invalidtoken');
    expect(response.statusCode).toBe(403);
  });

  it('should return success message for protected route with valid token', async () => {
    const response = await request(app)
      .get('/api/protected')
      .set('Authorization', `Bearer ${token}`);
    expect(response.statusCode).toBe(200);
    expect(response.body).toHaveProperty('message');
    expect(response.body.message).toContain('Hello, testuser_api!');
  });

  it('should register a new user', async () => {
    const response = await request(app)
      .post('/register')
      .send({
        username: 'newuser',
        password: 'newpassword'
      });
    expect(response.statusCode).toBe(201);
    expect(response.body.message).toBe('User registered successfully');
  });

  it('should return 409 if user already exists during registration', async () => {
    const response = await request(app)
      .post('/register')
      .send({
        username: 'testuser_api', // User already registered in beforeAll
        password: 'somepassword'
      });
    expect(response.statusCode).toBe(409);
    expect(response.body.message).toBe('User already exists');
  });

  it('should return a token upon successful login', async () => {
    const response = await request(app)
      .post('/login')
      .send({
        username: 'testuser_api',
        password: 'password123_api'
      });
    expect(response.statusCode).toBe(200);
    expect(response.body).toHaveProperty('token');
  });

  it('should return 401 for login with invalid credentials', async () => {
    const response = await request(app)
      .post('/login')
      .send({
        username: 'testuser_api',
        password: 'wrongpassword'
      });
    expect(response.statusCode).toBe(401);
    expect(response.body.message).toBe('Invalid credentials');
  });
});

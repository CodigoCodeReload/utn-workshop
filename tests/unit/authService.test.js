const authService = require('../../src/services/authService');

describe('Auth Service', () => {
  describe('validateCredentials', () => {
    it('should return user object for valid credentials', () => {
      const user = authService.validateCredentials('admin', 'admin123');
      expect(user).toEqual({ id: 1, username: 'admin', role: 'admin' });
    });

    it('should return null for invalid credentials', () => {
      const user = authService.validateCredentials('admin', 'wrongpassword');
      expect(user).toBeNull();
    });
  });

  describe('generateToken', () => {
    it('should generate a JWT token', () => {
      const user = { id: 1, username: 'admin' };
      const token = authService.generateToken(user);
      expect(typeof token).toBe('string');
      expect(token).not.toBeNull();
    });
  });

  describe('verifyToken', () => {
    let token;
    const user = { id: 1, username: 'admin' };

    beforeAll(() => {
      token = authService.generateToken(user);
    });

    it('should verify a valid token and return decoded payload', () => {
      const decoded = authService.verifyToken(token);
      expect(decoded).toHaveProperty('id', 1);
      expect(decoded).toHaveProperty('username', 'admin');
    });

    it('should return null for an invalid token', () => {
      const decoded = authService.verifyToken('invalid-token');
      expect(decoded).toBeNull();
    });

    it('should return null for an expired token (simulated)', () => {
      // To properly test expiration, we'd need to mock jwt.verify or generate a token with a past expiry.
      // For this unit test, we'll rely on the basic verification.
      // A more robust test would involve setting a short expiry and waiting.
      const expiredToken = jwt.sign({ id: 1, username: 'admin' }, process.env.JWT_SECRET || 'secret-key-taller', { expiresIn: '-1s' });
      const decoded = authService.verifyToken(expiredToken);
      expect(decoded).toBeNull();
    });
  });
});

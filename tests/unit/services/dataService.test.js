const { getProtectedData } = require('../../../src/services/dataService');

describe('dataService', () => {
  describe('getProtectedData', () => {
    test('debería devolver datos protegidos con el nombre de usuario y timestamp', () => {
      const mockUser = { username: 'testuser', id: '123' };
      const data = getProtectedData(mockUser);

      expect(data).toHaveProperty('message');
      expect(data.message).toContain('Bienvenido testuser');
      expect(data).toHaveProperty('timestamp');
      expect(new Date(data.timestamp)).toBeInstanceOf(Date);
      expect(data).toHaveProperty('userData');
      expect(data.userData).toEqual({
        id: '123',
        roles: ['user']
      });
    });

    test('debería incluir roles si están presentes en el usuario', () => {
      const mockUser = { username: 'admin', id: '456', roles: ['admin', 'editor'] };
      const data = getProtectedData(mockUser);

      expect(data.userData.roles).toEqual(['admin', 'editor']);
    });

    test('debería manejar un usuario sin roles definidos', () => {
      const mockUser = { username: 'guest', id: '789' };
      const data = getProtectedData(mockUser);

      expect(data.userData.roles).toEqual(['user']);
    });
  });
});

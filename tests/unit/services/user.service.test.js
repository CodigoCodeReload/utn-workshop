const UserService = require('../../../src/services/user.service');

// Mock del repositorio de usuarios
const mockUserRepository = {
  findActiveUsers: jest.fn(),
  findById: jest.fn(),
  create: jest.fn()
};

describe('UserService', () => {
  let userService;

  beforeEach(() => {
    // Reiniciar mocks antes de cada test
    jest.clearAllMocks();
    userService = new UserService(mockUserRepository);
  });

  describe('findAll', () => {
    it('debería llamar a findActiveUsers en el repositorio y retornar el resultado', async () => {
      const mockUsers = [{ id: 1, username: 'testuser', email: 'test@example.com', isActive: true }];
      mockUserRepository.findActiveUsers.mockResolvedValue(mockUsers);

      const users = await userService.findAll();

      expect(mockUserRepository.findActiveUsers).toHaveBeenCalledTimes(1);
      expect(users).toEqual(mockUsers);
    });
  });

  describe('findById', () => {
    it('debería llamar a findById en el repositorio y retornar el usuario si existe', async () => {
      const mockUser = { id: 1, username: 'testuser', email: 'test@example.com', isActive: true };
      mockUserRepository.findById.mockResolvedValue(mockUser);

      const user = await userService.findById(1);

      expect(mockUserRepository.findById).toHaveBeenCalledTimes(1);
      expect(mockUserRepository.findById).toHaveBeenCalledWith(1);
      expect(user).toEqual(mockUser);
    });

    it('debería lanzar un error 404 si el usuario no es encontrado', async () => {
      mockUserRepository.findById.mockResolvedValue(null);

      await expect(userService.findById(999)).rejects.toThrow('Usuario no encontrado');
      await expect(userService.findById(999)).rejects.toHaveProperty('statusCode', 404);
      expect(mockUserRepository.findById).toHaveBeenCalledTimes(1);
      expect(mockUserRepository.findById).toHaveBeenCalledWith(999);
    });
  });

  describe('create', () => {
    it('debería lanzar un error 400 si faltan username o email', async () => {
      await expect(userService.create({ username: 'testuser' })).rejects.toThrow('Username y email son campos requeridos');
      await expect(userService.create({ username: 'testuser' })).rejects.toHaveProperty('statusCode', 400);
      await expect(userService.create({ email: 'test@example.com' })).rejects.toThrow('Username y email son campos requeridos');
      await expect(userService.create({ email: 'test@example.com' })).rejects.toHaveProperty('statusCode', 400);
      await expect(userService.create({})).rejects.toThrow('Username y email son campos requeridos');
      await expect(userService.create({})).rejects.toHaveProperty('statusCode', 400);
      expect(mockUserRepository.create).not.toHaveBeenCalled();
    });

    it('debería llamar a create en el repositorio y retornar el usuario creado', async () => {
      const userData = { username: 'newuser', email: 'new@example.com' };
      const createdUser = { id: 2, ...userData, isActive: true };
      mockUserRepository.create.mockResolvedValue(createdUser);

      const user = await userService.create(userData);

      expect(mockUserRepository.create).toHaveBeenCalledTimes(1);
      expect(mockUserRepository.create).toHaveBeenCalledWith(userData);
      expect(user).toEqual(createdUser);
    });
  });
});

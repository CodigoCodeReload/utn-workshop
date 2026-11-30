const ResourceService = require('../../src/services/resource.service');

describe('ResourceService', () => {
  let resourceService;
  let mockRepository;

  beforeEach(() => {
    mockRepository = {
      save: jest.fn()
    };
    resourceService = new ResourceService(mockRepository);
  });

  describe('processData', () => {
    it('should save the entity with createdBy and createdAt fields', async () => {
      const payload = { name: 'Test Resource', data: 'some data' };
      const user = { id: 'user123' };
      const expectedEntity = {
        ...payload,
        createdBy: user.id,
        createdAt: expect.any(String)
      };

      mockRepository.save.mockResolvedValue(expectedEntity);

      const result = await resourceService.processData(payload, user);

      expect(mockRepository.save).toHaveBeenCalledWith(expectedEntity);
      expect(result).toEqual(expectedEntity);
    });

    it('should save the entity with createdBy as "anonymous" if no user is provided', async () => {
      const payload = { name: 'Anonymous Resource' };
      const expectedEntity = {
        ...payload,
        createdBy: 'anonymous',
        createdAt: expect.any(String)
      };

      mockRepository.save.mockResolvedValue(expectedEntity);

      const result = await resourceService.processData(payload);

      expect(mockRepository.save).toHaveBeenCalledWith(expectedEntity);
      expect(result).toEqual(expectedEntity);
    });
  });
});

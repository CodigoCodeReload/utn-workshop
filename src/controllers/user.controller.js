const BaseController = require('./base.controller');

class UserController extends BaseController {
  constructor(userService) {
    super();
    this.userService = userService;
  }

  getUsers = (req, res, next) => {
    try {
      const users = this.userService.findAll();
      return this.sendResponse(res, 200, users);
    } catch (error) {
      next(error);
    }
  };

  getUserById = (req, res, next) => {
    try {
      const { id } = req.params;
      const user = this.userService.findById(id);
      if (!user) {
        return this.sendResponse(res, 404, { message: 'User not found' });
      }
      return this.sendResponse(res, 200, user);
    } catch (error) {
      next(error);
    }
  };

  createUser = (req, res, next) => {
    try {
      const newUser = this.userService.create(req.body);
      return this.sendResponse(res, 201, newUser);
    } catch (error) {
      next(error);
    }
  };

  updateUser = (req, res, next) => {
    try {
      const { id } = req.params;
      const updatedUser = this.userService.update(id, req.body);
      if (!updatedUser) {
        return this.sendResponse(res, 404, { message: 'User not found' });
      }
      return this.sendResponse(res, 200, updatedUser);
    } catch (error) {
      next(error);
    }
  };

  deleteUser = (req, res, next) => {
    try {
      const { id } = req.params;
      const deletedUser = this.userService.delete(id);
      if (!deletedUser) {
        return this.sendResponse(res, 404, { message: 'User not found' });
      }
      return this.sendResponse(res, 200, { message: 'User deleted successfully' });
    } catch (error) {
      next(error);
    }
  };
}

module.exports = UserController;

const express = require('express');
const UserRepository = require('./repositories/user.repository');
const UserService = require('./services/user.service');
const UserController = require('./controllers/user.controller');
const AuthMiddleware = require('./middlewares/auth.middleware');
const ErrorMiddleware = require('./middlewares/error.middleware');
const jwt = require('jsonwebtoken');

class App {
  constructor() {
    this.expressApp = express();
    this.configureMiddleware();
    this.configureRoutes();
    this.configureErrorHandling();
  }

  configureMiddleware() {
    this.expressApp.use(express.json());
  }

  configureRoutes() {
    // Inyección de dependencias
    const userRepository = new UserRepository();
    const userService = new UserService(userRepository);
    const userController = new UserController(userService);

    // Ruta de Login para generación de token de prueba
    this.expressApp.post('/api/auth/login', (req, res) => {
      const { username } = req.body;
      // En un entorno real, se validaría el usuario y contraseña
      // y se usaría una clave secreta segura (ej. de variables de entorno)
      const token = jwt.sign({ username, role: 'admin' }, process.env.JWT_SECRET || 'secret_key_demo', { expiresIn: '1h' });
      res.json({ success: true, token });
    });

    // Rutas protegidas de Usuarios
    const router = express.Router();
    router.use(AuthMiddleware.authenticate);

    router.get('/users', userController.getUsers);
    router.get('/users/:id', userController.getUserById);
    router.post('/users', userController.createUser);

    this.expressApp.use('/api', router);
  }

  configureErrorHandling() {
    this.expressApp.use(ErrorMiddleware.handleError);
  }
}

module.exports = new App().expressApp;

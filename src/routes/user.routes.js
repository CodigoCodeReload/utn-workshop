const express = require('express');
const router = express.Router();
const UserController = require('../controllers/user.controller');
const UserService = require('../services/user.service');
const UserModel = require('../models/user.model'); // Asumiendo que existe un UserModel
const UserRepository = require('../repositories/user.repository'); // Asumiendo que existe un UserRepository

const userRepository = new UserRepository(UserModel);
const userService = new UserService(userRepository);
const userController = new UserController(userService);

router.get('/', (req, res, next) => userController.getUsers(req, res, next));
router.post('/', (req, res, next) => userController.createUser(req, res, next));
router.get('/:id', (req, res, next) => userController.getUserById(req, res, next));
router.put('/:id', (req, res, next) => userController.updateUser(req, res, next));
router.delete('/:id', (req, res, next) => userController.deleteUser(req, res, next));

module.exports = router;

{
  "files": [
    {
      "path": ".gitignore",
      "content": "node_modules/\ndist/\n.env\n*.log"
    },
    {
      "path": "README.md",
      "content": "# Sistema de Gestión de Citas para Taller Mecánico\n\nEste proyecto implementa un backend para un sistema de gestión de citas para un taller mecánico.\n\n## Funcionalidades Principales:\n\n*   **Reserva de Citas:** Formulario interactivo para seleccionar servicio, fecha y hora disponible.\n*   **Consulta de Estado:** Vista mediante código de seguimiento o login para ver la fase actual del vehículo (Recepción, En Diagnóstico, En Reparación, Listo).\n*   **Notificaciones:** Envío automático de emails transaccionales (confirmación de cita, cambio de estado, aviso de recogida).\n\n## Stack Tecnológico:\n\n*   Lenguaje: JavaScript/Node.js\n*   Framework: Express.js\n\n## Estructura del Proyecto:\n\n```\n.\n├── .gitignore\n├── README.md\n├── package.json\n├── src/\n│   ├── app.js\n│   ├── server.js\n│   ├── controllers/\n│   │   ├── authController.js\n│   │   └── dataController.js\n│   ├── middleware/\n│   │   └── authMiddleware.js\n│   ├── routes/\n│   │   ├── authRoutes.js\n│   │   └── dataRoutes.js\n│   └── services/\n│       ├── authService.js\n│       └── dataService.js\n└── tests/\n    └── app.test.js\n```\n\n## Instalación y Ejecución:\n\n1.  Clonar el repositorio.\n2.  Ejecutar `npm install` para instalar las dependencias.\n3.  Ejecutar `npm start` para iniciar el servidor.\n\n## Tests:\n\nEjecutar `npm test` para correr la suite de tests de aceptación."
    },
    {
      "path": "package.json",
      "content": {
        "name": "taller-mecanico-backend",
        "version": "1.0.0",
        "description": "Backend para sistema de gestión de citas de taller mecánico",
        "main": "src/server.js",
        "scripts": {
          "start": "node src/server.js",
          "dev": "nodemon src/server.js",
          "test": "jest"
        },
        "keywords": [],
        "author": "",
        "license": "ISC",
        "dependencies": {
          "express": "^4.18.2"
        },
        "devDependencies": {
          "jest": "^29.7.0",
          "nodemon": "^3.0.1",
          "supertest": "^6.3.3"
        }
      }
    },
    {
      "path": "src/app.js",
      "content": "const express = require('express');\nconst authRoutes = require('./routes/authRoutes');\nconst dataRoutes = require('./routes/dataRoutes');\n\nconst app = express();\n\napp.use(express.json());\n\napp.use('/api/auth', authRoutes);\napp.use('/api/data', dataRoutes);\n\n// Middleware para manejar errores 404\napp.use((req, res, next) => {\n  res.status(404).json({ message: 'Ruta no encontrada' });\n});\n\n// Middleware global para manejar errores\napp.use((err, req, res, next) => {\n  console.error(err.stack);\n  res.status(500).json({ message: 'Algo salió mal en el servidor' });\n});\n\nmodule.exports = app;\n"
    },
    {
      "path": "src/server.js",
      "content": "const app = require('./app');\nconst PORT = process.env.PORT || 3000;\n\napp.listen(PORT, () => {\n  console.log(`Servidor corriendo en el puerto ${PORT}`);\n});\n"
    },
    {
      "path": "src/controllers/authController.js",
      "content": "const authService = require('../services/authService');\n\nconst login = async (req, res, next) => {\n  try {\n    const { username, password } = req.body;\n    const token = await authService.login(username, password);\n    res.json({ token });\n  } catch (error) {\n    next(error);\n  }\n};\n\nmodule.exports = {\n  login,\n};\n"
    },
    {
      "path": "src/controllers/dataController.js",
      "content": "const dataService = require('../services/dataService');\n\nconst getVehicleStatus = async (req, res, next) => {\n  try {\n    const trackingCode = req.params.trackingCode;\n    const status = await dataService.getVehicleStatus(trackingCode);\n    res.json({ status });\n  } catch (error) {\n    next(error);\n  }\n};\n\nconst bookAppointment = async (req, res, next) => {\n  try {\n    const appointmentData = req.body;\n    const result = await dataService.bookAppointment(appointmentData);\n    res.status(201).json(result);\n  } catch (error) {\n    next(error);\n  }\n};\n\nmodule.exports = {\n  getVehicleStatus,\n  bookAppointment,\n};\n"
    },
    {
      "path": "src/middleware/authMiddleware.js",
      "content": "const authService = require('../services/authService');\n\nconst authenticate = (req, res, next) => {\n  const authHeader = req.headers['authorization'];\n  const token = authHeader && authHeader.split(' ')[1];\n\n  if (token == null) return res.sendStatus(401);\n\n  authService.verifyToken(token, (err, user) => {\n    if (err) return res.sendStatus(403);\n    req.user = user;\n    next();\n  });\n};\n\nmodule.exports = {\n  authenticate,\n};\n"
    },
    {
      "path": "src/routes/authRoutes.js",
      "content": "const express = require('express');\nconst authController = require('../controllers/authController');\n\nconst router = express.Router();\n\nrouter.post('/login', authController.login);\n\nmodule.exports = router;\n"
    },
    {
      "path": "src/routes/dataRoutes.js",
      "content": "const express = require('express');\nconst dataController = require('../controllers/dataController');\nconst authMiddleware = require('../middleware/authMiddleware');\n\nconst router = express.Router();\n\n// Rutas protegidas por autenticación\nrouter.post('/appointments', authMiddleware.authenticate, dataController.bookAppointment);\n\n// Rutas públicas\nrouter.get('/vehicles/:trackingCode/status', dataController.getVehicleStatus);\n\nmodule.exports = router;\n"
    },
    {
      "path": "src/services/authService.js",
      "content": "// Simulación de un servicio de autenticación\n\nconst jwt = require('jsonwebtoken');\nconst JWT_SECRET = process.env.JWT_SECRET || 'supersecretkey'; // Usar variable de entorno en producción\n\nconst users = {\n  admin: 'password123'\n};\n\nconst login = async (username, password) => {\n  if (users[username] !== password) {\n    const error = new Error('Credenciales inválidas');\n    error.status = 401;\n    throw error;\n  }\n  const token = jwt.sign({ username }, JWT_SECRET, { expiresIn: '1h' });\n  return token;\n};\n\nconst verifyToken = (token, callback) => {\n  jwt.verify(token, JWT_SECRET, (err, decoded) => {\n    if (err) {\n      return callback(err, null);\n    }\n    callback(null, decoded);\n  });\n};\n\nmodule.exports = {\n  login,\n  verifyToken,\n};\n"
    },
    {
      "path": "src/services/dataService.js",
      "content": "// Simulación de un servicio de datos\n\nconst vehicleData = {\n  'ABC123XYZ': { status: 'En Reparación' },\n  'DEF456UVW': { status: 'Listo' }\n};\n\nconst appointments = [];\n\nconst getVehicleStatus = async (trackingCode) => {\n  return new Promise((resolve, reject) => {\n    setTimeout(() => {\n      if (vehicleData[trackingCode]) {\n        resolve(vehicleData[trackingCode]);\n      } else {\n        const error = new Error('Código de seguimiento no encontrado');\n        error.status = 404;\n        reject(error);\n      }\n    }, 500);\n  });\n};\n\nconst bookAppointment = async (appointmentData) => {\n  return new Promise((resolve, reject) => {\n    setTimeout(() => {\n      // Simular validación y guardado\n      if (!appointmentData.service || !appointmentData.dateTime) {\n        const error = new Error('Datos de cita incompletos');\n        error.status = 400;\n        reject(error);\n      } else {\n        const newAppointment = { ...appointmentData, id: Date.now(), status: 'Confirmada' };\n        appointments.push(newAppointment);\n        console.log('Cita agendada:', newAppointment);\n        resolve({ message: 'Cita agendada exitosamente', appointmentId: newAppointment.id });\n      }\n    }, 500);\n  });\n};\n\nmodule.exports = {\n  getVehicleStatus,\n  bookAppointment,\n};\n"
    },
    {
      "path": "tests/app.test.js",
      "content": "const request = require('supertest');\nconst app = require('../src/app');\n\ndescribe('API Endpoints', () => {\n  // Mock para el servicio de autenticación\n  jest.mock('../src/services/authService', () => ({\n    login: jest.fn(),\n    verifyToken: jest.fn(),\n  }));\n  const authService = require('../src/services/authService');\n\n  // Mock para el servicio de datos\n  jest.mock('../src/services/dataService', () => ({\n    getVehicleStatus: jest.fn(),\n    bookAppointment: jest.fn(),\n  }));\n  const dataService = require('../src/services/dataService');\n\n  // Mock para JWT\n  jest.mock('jsonwebtoken', () => ({\n    sign: jest.fn(),\n    verify: jest.fn(),\n  }));\n  const jwt = require('jsonwebtoken');\n\n  beforeEach(() => {\n    // Limpiar mocks antes de cada test\n    jest.clearAllMocks();\n  });\n\n  describe('POST /api/auth/login', () => {\n    it('debería devolver un token si las credenciales son válidas', async () => {\n      const mockToken = 'fake-jwt-token';\n      authService.login.mockResolvedValue(mockToken);\n      jwt.sign.mockReturnValue(mockToken);\n\n      const response = await request(app)\n        .post('/api/auth/login')\n        .send({ username: 'admin', password: 'password123' });\n\n      expect(response.status).toBe(200);\n      expect(response.body).toHaveProperty('token', mockToken);\n      expect(authService.login).toHaveBeenCalledWith('admin', 'password123');\n    });\n\n    it('debería devolver 401 si las credenciales son inválidas', async () => {\n      const error = new Error('Credenciales inválidas');\n      error.status = 401;\n      authService.login.mockRejectedValue(error);\n\n      const response = await request(app)\n        .post('/api/auth/login')\n        .send({ username: 'admin', password: 'wrongpassword' });\n\n      expect(response.status).toBe(401);\n      expect(response.body).not.toHaveProperty('token');\n    });\n  });\n\n  describe('GET /api/data/vehicles/:trackingCode/status', () => {\n    it('debería devolver el estado de un vehículo', async () => {\n      const mockStatus = { status: 'En Diagnóstico' };\n      dataService.getVehicleStatus.mockResolvedValue(mockStatus);\n\n      const response = await request(app).get('/api/data/vehicles/XYZ789/status');\n\n      expect(response.status).toBe(200);\n      expect(response.body).toEqual(mockStatus);\n      expect(dataService.getVehicleStatus).toHaveBeenCalledWith('XYZ789');\n    });\n\n    it('debería devolver 404 si el código de seguimiento no existe', async () => {\n      const error = new Error('Código de seguimiento no encontrado');\n      error.status = 404;\n      dataService.getVehicleStatus.mockRejectedValue(error);\n\n      const response = await request(app).get('/api/data/vehicles/NONEXISTENT/status');\n\n      expect(response.status).toBe(404);\n      expect(response.body).toHaveProperty('message', 'Código de seguimiento no encontrado');\n    });\n  });\n\n  describe('POST /api/data/appointments', () => {\n    const mockToken = 'valid-token';\n    const appointmentData = {\n      service: 'Cambio de Aceite',\n      dateTime: '2023-12-31T10:00:00Z'\n    };\n\n    it('debería agendar una cita si el usuario está autenticado', async () => {\n      const mockResponse = { message: 'Cita agendada exitosamente', appointmentId: 123 };\n      dataService.bookAppointment.mockResolvedValue(mockResponse);\n      authService.verifyToken.mockImplementation((token, cb) => cb(null, { username: 'admin' }));\n\n      const response = await request(app)\n        .post('/api/data/appointments')\n        .set('Authorization', `Bearer ${mockToken}`)\n        .send(appointmentData);\n\n      expect(response.status).toBe(201);\n      expect(response.body).toEqual(mockResponse);\n      expect(authService.verifyToken).toHaveBeenCalledWith(mockToken, expect.any(Function));\n      expect(dataService.bookAppointment).toHaveBeenCalledWith(appointmentData);\n    });\n\n    it('debería devolver 401 si no se proporciona token', async () => {\n      const response = await request(app)\n        .post('/api/data/appointments')\n        .send(appointmentData);\n\n      expect(response.status).toBe(401);\n    });\n\n    it('debería devolver 403 si el token es inválido', async () => {\n      authService.verifyToken.mockImplementation((token, cb) => cb(new Error('Token inválido'), null));\n\n      const response = await request(app)\n        .post('/api/data/appointments')\n        .set('Authorization', `Bearer ${mockToken}`)\n        .send(appointmentData);\n\n      expect(response.status).toBe(403);\n    });\n\n    it('debería devolver 400 si los datos de la cita son incompletos', async () => {\n      const error = new Error('Datos de cita incompletos');\n      error.status = 400;\n      dataService.bookAppointment.mockRejectedValue(error);\n      authService.verifyToken.mockImplementation((token, cb) => cb(null, { username: 'admin' }));\n\n      const response = await request(app)\n        .post('/api/data/appointments')\n        .set('Authorization', `Bearer ${mockToken}`)\n        .send({ service: 'Cambio de Aceite' }); // Falta dateTime\n\n      expect(response.status).toBe(400);\n      expect(response.body).toHaveProperty('message', 'Datos de cita incompletos');\n    });\n  });\n});\n"
    }
  ],
  "commit_message": "feat: Implementar estructura inicial del proyecto backend",
  "pr_title": "Implementación de Estructura Inicial del Proyecto Backend",
  "pr_description": "Se establece la estructura base del proyecto backend siguiendo las convenciones definidas:\n\n- Creación de directorios `src/` y `tests/`.\n- Archivos de
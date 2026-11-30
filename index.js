{
  "files": [
    {
      "path": "src/app.js",
      "content": "const express = require('express');\nconst cors = require('cors');\n\nconst appointmentRouter = require('./routes/appointmentRoutes');\nconst statusRouter = require('./routes/statusRoutes');\n\nconst app = express();\n\n// Middlewares\napp.use(cors());\napp.use(express.json());\n\n// Routes\napp.use('/api/appointments', appointmentRouter);\napp.use('/api/status', statusRouter);\n\n// Basic error handling middleware (can be expanded)\napp.use((err, req, res, next) => {\n  console.error(err.stack);\n  res.status(500).send('Something broke!');\n});\n\nmodule.exports = app;\n"
    },
    {
      "path": "src/server.js",
      "content": "const app = require('./app');\n\nconst PORT = process.env.PORT || 3000;\n\napp.listen(PORT, () => {\n  console.log(`Server is running on port ${PORT}`);\n});\n"
    },
    {
      "path": "src/routes/appointmentRoutes.js",
      "content": "const express = require('express');\nconst appointmentController = require('../controllers/appointmentController');\n\nconst router = express.Router();\n\n// POST /api/appointments - Create a new appointment\nrouter.post('/', appointmentController.createAppointment);\n\n// GET /api/appointments/:id - Get appointment details\nrouter.get('/:id', appointmentController.getAppointmentById);\n\n// GET /api/appointments/available-slots - Get available slots (example)\nrouter.get('/available-slots', appointmentController.getAvailableSlots);\n\nmodule.exports = router;\n"
    },
    {
      "path": "src/routes/statusRoutes.js",
      "content": "const express = require('express');\nconst statusController = require('../controllers/statusController');\n\nconst router = express.Router();\n\n// GET /api/status/:trackingCode - Get vehicle status by tracking code\nrouter.get('/:trackingCode', statusController.getVehicleStatus);\n\nmodule.exports = router;\n"
    },
    {
      "path": "src/controllers/appointmentController.js",
      "content": "const appointmentService = require('../services/appointmentService');\n\nconst createAppointment = async (req, res, next) => {\n  try {\n    const appointmentData = req.body;\n    const newAppointment = await appointmentService.createAppointment(appointmentData);\n    res.status(201).json(newAppointment);\n  } catch (error) {\n    next(error);\n  }\n};\n\nconst getAppointmentById = async (req, res, next) => {\n  try {\n    const { id } = req.params;\n    const appointment = await appointmentService.findAppointmentById(id);\n    if (appointment) {\n      res.json(appointment);\n    } else {\n      res.status(404).json({ message: 'Appointment not found' });\n    }\n  } catch (error) {\n    next(error);\n  }\n};\n\nconst getAvailableSlots = async (req, res, next) => {\n  try {\n    // Placeholder for actual logic to fetch available slots\n    const availableSlots = await appointmentService.findAvailableSlots(req.query);\n    res.json(availableSlots);\n  } catch (error) {\n    next(error);\n  }\n};\n\nmodule.exports = {\n  createAppointment,\n  getAppointmentById,\n  getAvailableSlots\n};\n"
    },
    {
      "path": "src/controllers/statusController.js",
      "content": "const statusService = require('../services/statusService');\n\nconst getVehicleStatus = async (req, res, next) => {\n  try {\n    const { trackingCode } = req.params;\n    const status = await statusService.findVehicleStatus(trackingCode);\n    if (status) {\n      res.json(status);\n    } else {\n      res.status(404).json({ message: 'Vehicle status not found' });\n    }\n  } catch (error) {\n    next(error);\n  }\n};\n\nmodule.exports = {\n  getVehicleStatus\n};\n"
    },
    {
      "path": "src/services/appointmentService.js",
      "content": "const appointmentRepository = require('../repositories/appointmentRepository');\n\nconst createAppointment = async (appointmentData) => {\n  // Add business logic here (e.g., validation, checking availability)\n  return await appointmentRepository.save(appointmentData);\n};\n\nconst findAppointmentById = async (id) => {\n  return await appointmentRepository.findById(id);\n};\n\nconst findAvailableSlots = async (query) => {\n  // Placeholder for actual logic to find available slots\n  // This would likely involve querying a database based on service, date, etc.\n  console.log('Finding available slots for:', query);\n  return [{ dateTime: '2023-10-27T10:00:00Z' }, { dateTime: '2023-10-27T11:00:00Z' }];\n};\n\nmodule.exports = {\n  createAppointment,\n  findAppointmentById,\n  findAvailableSlots\n};\n"
    },
    {
      "path": "src/services/statusService.js",
      "content": "const statusRepository = require('../repositories/statusRepository');\n\nconst findVehicleStatus = async (trackingCode) => {\n  // Add business logic here if needed\n  return await statusRepository.findByTrackingCode(trackingCode);\n};\n\nmodule.exports = {\n  findVehicleStatus\n};\n"
    },
    {
      "path": "src/repositories/appointmentRepository.js",
      "content": "// Mock repository for demonstration purposes\n// In a real application, this would interact with a database (e.g., MongoDB, PostgreSQL)\n\nlet appointments = [];\nlet nextId = 1;\n\nconst save = async (appointmentData) => {\n  const newAppointment = {\n    id: nextId++,\n    ...appointmentData,\n    createdAt: new Date()\n  };\n  appointments.push(newAppointment);\n  console.log('Appointment saved:', newAppointment);\n  return newAppointment;\n};\n\nconst findById = async (id) => {\n  const appointment = appointments.find(app => app.id === parseInt(id));\n  console.log(`Finding appointment by ID ${id}:`, appointment);\n  return appointment;\n};\n\nmodule.exports = {\n  save,\n  findById\n};\n"
    },
    {
      "path": "src/repositories/statusRepository.js",
      "content": "// Mock repository for demonstration purposes\n// In a real application, this would interact with a database\n\nconst mockStatuses = {\n  'TRACK123': { trackingCode: 'TRACK123', status: 'En Diagnóstico', history: [] },\n  'TRACK456': { trackingCode: 'TRACK456', status: 'Listo', history: [] }\n};\n\nconst findByTrackingCode = async (trackingCode) => {\n  const status = mockStatuses[trackingCode];\n  console.log(`Finding status for tracking code ${trackingCode}:`, status);\n  return status;\n};\n\nmodule.exports = {\n  findByTrackingCode\n};\n"
    },
    {
      "path": "src/middlewares/errorHandler.js",
      "content": "// Example of a custom error handler middleware (can be expanded)\nconst errorHandler = (err, req, res, next) => {\n  console.error(err.stack);\n  const statusCode = err.statusCode || 500;\n  res.status(statusCode).json({\n    message: err.message || 'Internal Server Error',\n    ...(process.env.NODE_ENV === 'development' && { stack: err.stack })\n  });\n};\n\nmodule.exports = errorHandler;\n"
    },
    {
      "path": "package.json",
      "content": "{\n  \"name\": \"car-service-api\",\n  \"version\": \"1.0.0\",\n  \"description\": \"API for car service appointments and status tracking\",\n  \"main\": \"src/server.js\",\n  \"scripts\": {\n    \"start\": \"node src/server.js\",\n    \"dev\": \"nodemon src/server.js\"\n  },\n  \"keywords\": [],\n  \"author\": \"\",\n  \"license\": \"ISC\",\n  \"dependencies\": {\n    \"cors\": \"^2.8.5\",\n    \"express\": \"^4.18.2\"\n  },\n  \"devDependencies\": {\n    \"nodemon\": \"^3.0.1\"\n  }\n}\n"
    },
    {
      "path": ".gitignore",
      "content": "node_modules/\n.env\n"
    },
    {
      "path": "README.md",
      "content": "# Car Service API\n\nThis project implements a RESTful API for managing car service appointments and tracking vehicle status.\n\n## Technologies\n\n*   **Node.js**\n*   **Express.js**\n\n## Project Structure\n\n```\ncar-service-api/\n├── src/\n│   ├── controllers/\n│   ├── middlewares/\n│   ├── repositories/\n│   ├── routes/\n│   ├── services/\n│   ├── app.js\n│   └── server.js\n├── .gitignore\n├── package.json\n└── README.md\n```\n\n## Setup and Running\n\n1.  **Clone the repository:**\n    ```bash\n    git clone <repository-url>\n    cd car-service-api\n    ```\n\n2.  **Install dependencies:**\n    ```bash\n    npm install\n    ```\n\n3.  **Run the server:**\n    ```bash\n    npm start\n    ```\n    For development with hot-reloading:\n    ```bash\n    npm run dev\n    ```\n\n## API Endpoints\n\n### Appointments\n\n*   `POST /api/appointments`\n    *   Creates a new appointment.\n    *   Request Body:\n        ```json\n        {\n          \"service\": \"Oil Change\",\n          \"dateTime\": \"2023-10-27T10:00:00Z\",\n          \"customerName\": \"John Doe\",\n          \"customerEmail\": \"john.doe@example.com\",\n          \"vehicleLicensePlate\": \"ABC-123\"\n        }\n        ```\n    *   Response:\n        ```json\n        {\n          \"id\": 1,\n          \"service\": \"Oil Change\",\n          \"dateTime\": \"2023-10-27T10:00:00Z\",\n          \"customerName\": \"John Doe\",\n          \"customerEmail\": \"john.doe@example.com\",\n          \"vehicleLicensePlate\": \"ABC-123\",\n          \"createdAt\": \"2023-10-26T12:00:00Z\"\n        }\n        ```\n\n*   `GET /api/appointments/:id`\n    *   Retrieves details of a specific appointment.\n    *   Response:\n        ```json\n        {\n          \"id\": 1,\n          \"service\": \"Oil Change\",\n          \"dateTime\": \"2023-10-27T10:00:00Z\",\n          \"customerName\": \"John Doe\",\n          \"customerEmail\": \"john.doe@example.com\",\n          \"vehicleLicensePlate\": \"ABC-123\",\n          \"createdAt\": \"2023-10-26T12:00:00Z\"\n        }\n        ```\n\n*   `GET /api/appointments/available-slots?service=Oil Change&date=2023-10-27`\n    *   Retrieves available time slots for a given service and date.\n    *   Response:\n        ```json\n        [\n          {\"dateTime\": \"2023-10-27T10:00:00Z\"},\n          {\"dateTime\": \"2023-10-27T11:00:00Z\"}\n        ]\n        ```\n\n### Status Tracking\n\n*   `GET /api/status/:trackingCode`\n    *   Retrieves the current status of a vehicle using its tracking code.\n    *   Response:\n        ```json\n        {\n          \"trackingCode\": \"TRACK123\",\n          \"status\": \"En Diagnóstico\",\n          \"history\": []\n        }\n        ```\n"
    }
  ],
  "commit_message": "feat: Implement Express API architecture with layered structure",
  "pr_title": "Implement Express API Architecture",
  "pr_description": "This PR introduces the core Express API structure, implementing a layered architecture (Controllers, Services, Repositories) as per the design specifications.\n\n**Key changes:**\n\n*   Set up the main `app.js` and `server.js` files.\n*   Defined routes for appointments and status tracking.\n*   Implemented basic controllers for handling requests.\n*   Created service layers for business logic.\n*   Included mock repositories for data persistence simulation.\n*   Added essential middleware (CORS, JSON parsing).\n*   Provided a `README.md` with setup instructions and API endpoint details.\n*   Configured `package.json` and `.gitignore`."
}
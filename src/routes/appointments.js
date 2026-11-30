const express = require('express');
const router = express.Router();
const appointmentService = require('../services/appointmentService');
const authMiddleware = require('../middleware/authMiddleware');

// Middleware de autenticación para todas las rutas de citas
router.use(authMiddleware);

/**
 * @swagger
 * /appointments:
 *   post:
 *     summary: Crea una nueva cita
 *     tags: [Appointments]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/AppointmentInput'
 *     responses:
 *       201:
 *         description: Cita creada exitosamente
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Appointment'
 *       400:
 *         description: Error en la solicitud (ej. datos inválidos)
 *       401:
 *         description: No autorizado
 */
router.post('/', async (req, res) => {
  try {
    const newAppointment = await appointmentService.createAppointment(req.body);
    res.status(201).json(newAppointment);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

/**
 * @swagger
 * /appointments/available-slots:
 *   get:
 *     summary: Obtiene los horarios disponibles para una fecha específica
 *     tags: [Appointments]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: date
 *         schema:
 *           type: string
 *           format: date
 *         required: true
 *         description: Fecha para la cual obtener los horarios disponibles (YYYY-MM-DD)
 *     responses:
 *       200:
 *         description: Lista de horarios disponibles
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: string
 *                 format: time
 *       400:
 *         description: Error en la solicitud (ej. formato de fecha inválido)
 *       401:
 *         description: No autorizado
 */
router.get('/available-slots', async (req, res) => {
  const { date } = req.query;
  if (!date) {
    return res.status(400).json({ message: 'La fecha es requerida.' });
  }
  try {
    const availableSlots = await appointmentService.getAvailableSlots(date);
    res.json(availableSlots);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

/**
 * @swagger
 * /appointments/{id}:
 *   get:
 *     summary: Obtiene los detalles de una cita específica
 *     tags: [Appointments]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: string
 *         required: true
 *         description: ID de la cita a consultar
 *     responses:
 *       200:
 *         description: Detalles de la cita
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Appointment'
 *       404:
 *         description: Cita no encontrada
 *       401:
 *         description: No autorizado
 */
router.get('/:id', async (req, res) => {
  try {
    const appointment = await appointmentService.getAppointmentById(req.params.id);
    if (!appointment) {
      return res.status(404).json({ message: 'Cita no encontrada' });
    }
    res.json(appointment);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

/**
 * @swagger
 * /appointments/status/{trackingCode}:
 *   get:
 *     summary: Consulta el estado de una cita mediante código de seguimiento
 *     tags: [Appointments]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: trackingCode
 *         schema:
 *           type: string
 *         required: true
 *         description: Código de seguimiento de la cita
 *     responses:
 *       200:
 *         description: Estado de la cita
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                   example: "En Diagnóstico"
 *       404:
 *         description: Cita no encontrada o código de seguimiento inválido
 *       401:
 *         description: No autorizado
 */
router.get('/status/:trackingCode', async (req, res) => {
  try {
    const appointmentStatus = await appointmentService.getAppointmentStatusByTrackingCode(req.params.trackingCode);
    if (!appointmentStatus) {
      return res.status(404).json({ message: 'Cita no encontrada o código de seguimiento inválido' });
    }
    res.json(appointmentStatus);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;

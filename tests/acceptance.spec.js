const request = require('supertest');
const app = require('../src/app'); // Asegúrate de que la ruta a tu archivo principal de la app sea correcta

describe('API de Citas - Pruebas de Aceptación', () => {
  it('debería permitir reservar una cita exitosamente', async () => {
    const nuevaCita = {
      servicio: 'Mecánica General',
      fecha: '2024-12-15',
      hora: '10:00',
      nombreCliente: 'Juan Perez',
      telefonoCliente: '1234567890',
      emailCliente: 'juan.perez@example.com'
    };

    const response = await request(app)
      .post('/api/citas')
      .send(nuevaCita);

    expect(response.status).toBe(201);
    expect(response.body).toHaveProperty('id');
    expect(response.body.servicio).toBe(nuevaCita.servicio);
    expect(response.body.fecha).toBe(nuevaCita.fecha);
    expect(response.body.hora).toBe(nuevaCita.hora);
    expect(response.body.nombreCliente).toBe(nuevaCita.nombreCliente);
    expect(response.body.telefonoCliente).toBe(nuevaCita.telefonoCliente);
    expect(response.body.emailCliente).toBe(nuevaCita.emailCliente);
    expect(response.body.estado).toBe('Pendiente'); // Verificamos el estado inicial por defecto
  });

  it('debería fallar al intentar reservar una cita sin datos obligatorios', async () => {
    const citaIncompleta = {
      servicio: 'Cambio de Aceite'
      // Faltan fecha, hora, etc.
    };

    const response = await request(app)
      .post('/api/citas')
      .send(citaIncompleta);

    expect(response.status).toBe(500); // O el código de error que el servicio devuelva para datos inválidos
    expect(response.body).toHaveProperty('message');
    expect(response.body.message).toContain('Faltan datos obligatorios');
  });

  // Se pueden agregar más pruebas aquí para otros escenarios (ej. fechas/horas no disponibles, etc.)
});

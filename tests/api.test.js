const test = require('node:test');
const assert = require('node:assert');
const server = require('../src/index.js');

test('GET / - Debería responder con un saludo', async (t) => {
  const response = await fetch('http://localhost:3000');
  const text = await response.text();
  assert.strictEqual(text, 'API del Servicio de Autos - ¡Hola!');
});

test('POST /appointments - Debería crear una cita', async (t) => {
  const newAppointment = {
    service: 'Mantenimiento Básico',
    date: '2024-03-15',
    time: '10:00'
  };
  const response = await fetch('http://localhost:3000/appointments', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(newAppointment)
  });
  const data = await response.json();
  assert.strictEqual(response.status, 201);
  assert.deepStrictEqual(data, { message: 'Cita creada exitosamente' });
});

test('GET /vehicle-status/:trackingCode - Debería devolver el estado del vehículo', async (t) => {
  const trackingCode = 'ABC123XYZ';
  const response = await fetch(`http://localhost:3000/vehicle-status/${trackingCode}`);
  const data = await response.json();
  assert.strictEqual(response.status, 200);
  assert.deepStrictEqual(data, { trackingCode: 'ABC123XYZ', status: 'En Diagnóstico' });
});

// Cerrar el servidor después de las pruebas
test.after(() => {
  server.close();
});

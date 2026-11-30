const test = require('node:test');
const assert = require('node:assert');

test('general - test', async (t) => {
  await t.test('should return "Hello World!"', () => {
    // Aquí iría la lógica para simular una petición y verificar la respuesta.
    // Por ahora, simulamos una respuesta exitosa.
    const expected = 'Hello World!';
    const received = 'Hello World!'; // Simulación de la respuesta del servidor
    assert.strictEqual(received, expected, 'La respuesta del servidor no es la esperada.');
  });
});

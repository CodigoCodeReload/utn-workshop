const test = require('node:test');
const assert = require('node:assert');
const app = require('../src/app');

test('GET /api/data sin token debe retornar 401', async () => {
  const server = app.listen(0);
  const port = server.address().port;

  const res = await fetch(`http://localhost:${port}/api/data`);
  assert.strictEqual(res.status, 401);

  server.close();
});

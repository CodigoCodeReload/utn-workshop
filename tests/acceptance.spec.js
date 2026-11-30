import test from 'node:test';
import assert from 'node:assert';
import supertest from 'supertest';
import app from '../src/app.js';

test('Resource API Endpoints', async (t) => {
  const request = supertest(app);

  await t.test('POST /api/resource - Create a new resource', async () => {
    const response = await request.post('/api/resource').send({
      name: 'Test Resource',
      description: 'This is a test resource'
    });
    assert.strictEqual(response.status, 201);
    assert.ok(response.body.id);
    assert.strictEqual(response.body.name, 'Test Resource');
  });

  await t.test('GET /api/resource - Get all resources', async () => {
    const response = await request.get('/api/resource');
    assert.strictEqual(response.status, 200);
    assert.ok(Array.isArray(response.body));
  });

  await t.test('GET /api/resource/:id - Get a specific resource', async () => {
    // Assuming a resource with id '1' exists for this test
    const response = await request.get('/api/resource/1');
    assert.strictEqual(response.status, 200);
    assert.ok(response.body);
  });

  await t.test('PUT /api/resource/:id - Update a resource', async () => {
    // Assuming a resource with id '1' exists for this test
    const response = await request.put('/api/resource/1').send({
      description: 'Updated description'
    });
    assert.strictEqual(response.status, 200);
    assert.strictEqual(response.body.description, 'Updated description');
  });

  await t.test('DELETE /api/resource/:id - Delete a resource', async () => {
    // Assuming a resource with id '1' exists for this test
    const response = await request.delete('/api/resource/1');
    assert.strictEqual(response.status, 204);
  });
});

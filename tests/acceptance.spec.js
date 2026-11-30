import test from 'node:test';
import assert from 'node:assert';
import request from 'supertest';
import app from '../src/index.js'; // Assuming your app is exported from src/index.js

test('API endpoint should respond correctly', async (t) => {
  await t.test('GET / should return a welcome message', async () => {
    const response = await request(app).get('/');
    assert.strictEqual(response.status, 200);
    assert.strictEqual(response.text, 'API is running!');
  });

  // Add more acceptance tests here based on the design decisions:
  // - Appointment booking (POST /appointments)
  // - Checking appointment status (GET /appointments/:id)
  // - Simulating notifications (e.g., POST /notifications/send)
});

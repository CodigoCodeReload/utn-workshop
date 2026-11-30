import test from 'node:test';
import assert from 'node:assert';
import app from '../src/index.js'; // Assuming your main app file is src/index.js

test('API health check', async (t) => {
  await t.test('should return 200 OK for root path', async () => {
    const response = await fetch('http://localhost:3000/'); // Use the port your app listens on
    assert.strictEqual(response.status, 200, 'Expected status code 200');
    const text = await response.text();
    assert.strictEqual(text, 'API is running!', 'Expected API is running! message');
  });
});

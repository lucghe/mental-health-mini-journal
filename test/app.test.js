import { test } from 'node:test';
import assert from 'node:assert/strict';
import request from 'supertest';
import app from '../app.js';

// Run all tests with: npm test
// supertest sends a request to the Express app without starting a real server.

test('GET /api/status responds with status ok', async () => {
    const response = await request(app).get('/api/status');

    assert.equal(response.status, 200);
    assert.equal(response.body.status, 'ok');
});

// TODO: add tests for your own endpoints, including error cases (e.g., 404).

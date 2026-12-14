import { test } from 'node:test';
import assert from 'node:assert/strict';
import request from 'supertest';
import app from '../app.js';

// Run all tests with: npm test
// supertest sends a request to the Express app without starting a real server.

test('Check if /api/journalEntries/1 returns the correct reading', async() => {
    // Act: send the request
    const response = await request(app).get('/api/journalEntries/1');
    // Assert: check the response
    assert.equal(response.status, 200);
    assert.equal(response.body.id, 1);
});

test('Check for a missing reading', async () => {
    const response = await request(app).get('/api/journalEntries/101010');

    assert.equal(response.status, 404);
});

test('GET /api/status responds with status ok', async () => {
    const response = await request(app).get('/api/status');

    assert.equal(response.status, 200);
    assert.equal(response.body.status, 'ok');
});

test('GET /api/journalEntries/:id returns a journal entry', async () => {
    const response = await request(app).get('/api/journalEntries/2');

    assert.equal(response.status, 200);
    assert.deepEqual(response.body, {
        id: 2,
        mood: 'Anxious',
        scale: 6,
        day: '2026-12-14',
        timeOfDay: 'Afternoon',
    });
});

test('GET /api/journalEntries/:id returns 404 for an unknown entry', async () => {
    const response = await request(app).get('/api/journalEntries/999');

    assert.equal(response.status, 404);
    assert.deepEqual(response.body, { error: 'Journal entry not found' });
});

import { test } from 'node:test';
import assert from 'node:assert/strict';
import request from 'supertest';
import app from '../app.js';

// Run all tests with: npm test
// supertest sends a request to the Express app without starting a real server.

test('GET / serves the frontend', async () => {
    const response = await request(app).get('/');

    assert.equal(response.status, 200);
    assert.match(response.text, /Menty-Heal/);
    assert.match(response.text, /Add a journal entry/);
    assert.match(response.text, /id="entry-form"/);
    assert.match(response.text, /name="mood"/);
    assert.match(response.text, /name="scale"/);
    assert.match(response.text, /name="day"/);
    assert.match(response.text, /name="timeOfDay"/);
});

test('GET /openapi.yaml serves the API specification', async () => {
    const response = await request(app).get('/openapi.yaml');

    assert.equal(response.status, 200);
    assert.match(response.text, /openapi: 3\.1\.0/);
    assert.match(response.text, /\/api\/journalEntries:/);
    assert.match(response.text, /Add a journal entry/);
    assert.match(response.text, /\/api\/journalEntries\/\{id\}/);
});

test('GET /api-docs/ serves Swagger UI', async () => {
    const response = await request(app).get('/api-docs/');

    assert.equal(response.status, 200);
    assert.match(response.text, /Swagger UI/);
});

test('GET /api/status responds with status ok', async () => {
    const response = await request(app).get('/api/status');

    assert.equal(response.status, 200);
    assert.deepEqual(response.body, { status: 'ok' });
});

test('GET /api/journalEntries returns all journal entries', async () => {
    const response = await request(app).get('/api/journalEntries');

    assert.equal(response.status, 200);
    assert.deepEqual(response.body, [
        { id: 1, mood: 'Calm', scale: 8, day: '2026-12-14', timeOfDay: 'Morning' },
        { id: 2, mood: 'Anxious', scale: 6, day: '2026-12-14', timeOfDay: 'Afternoon' },
        { id: 3, mood: 'Anxious', scale: 3, day: '2026-12-14', timeOfDay: 'Evening' },
        { id: 4, mood: 'Calm', scale: 4, day: '2026-12-14', timeOfDay: 'Night' },
    ]);
});

test('GET /api/journalEntries/:id returns the matching journal entry', async () => {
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

test('GET /api/journalEntries/:id returns 404 when the entry does not exist', async () => {
    const response = await request(app).get('/api/journalEntries/999');

    assert.equal(response.status, 404);
    assert.deepEqual(response.body, { error: 'Journal entry not found' });
});

test('GET /api/journalEntries/:id returns 404 for a non-numeric ID', async () => {
    const response = await request(app).get('/api/journalEntries/not-a-number');

    assert.equal(response.status, 404);
    assert.deepEqual(response.body, { error: 'Journal entry not found' });
});

test('GET /api/cookies starts the visit counter and sets a protected cookie', async () => {
    const response = await request(app).get('/api/cookies');

    assert.equal(response.status, 200);
    assert.equal(response.text, 'Cookie was set to 1');
    assert.match(response.headers['set-cookie'][0], /visitCounter=1/);
    assert.match(response.headers['set-cookie'][0], /HttpOnly/);
    assert.match(response.headers['set-cookie'][0], /SameSite=Lax/);
});

test('GET /api/cookies increments an existing visit counter', async () => {
    const response = await request(app)
        .get('/api/cookies')
        .set('Cookie', 'visitCounter=4');

    assert.equal(response.status, 200);
    assert.equal(response.text, 'Cookie was set to 5');
    assert.match(response.headers['set-cookie'][0], /visitCounter=5/);
});

test('GET /api/cookies resets an invalid counter to 1', async () => {
    const response = await request(app)
        .get('/api/cookies')
        .set('Cookie', 'visitCounter=invalid');

    assert.equal(response.status, 200);
    assert.equal(response.text, 'Cookie was set to 1');
    assert.match(response.headers['set-cookie'][0], /visitCounter=1/);
});

test('POST /api/journalEntries creates an entry that can be retrieved', async () => {
    const newEntry = {
        mood: '  Hopeful  ',
        scale: 7,
        day: '2026-12-15',
        timeOfDay: 'Morning',
    };
    const response = await request(app)
        .post('/api/journalEntries')
        .send(newEntry);

    assert.equal(response.status, 201);
    assert.deepEqual(response.body, {
        id: 5,
        mood: 'Hopeful',
        scale: 7,
        day: '2026-12-15',
        timeOfDay: 'Morning',
    });

    const savedEntry = await request(app).get(`/api/journalEntries/${response.body.id}`);
    assert.equal(savedEntry.status, 200);
    assert.deepEqual(savedEntry.body, response.body);
});

test('POST /api/journalEntries rejects invalid fields', async () => {
    const invalidEntries = [
        { mood: ' ', scale: 5, day: '2026-12-15', timeOfDay: 'Morning' },
        { mood: 'Calm', scale: 0, day: '2026-12-15', timeOfDay: 'Morning' },
        { mood: 'Calm', scale: 5, day: '2026-02-30', timeOfDay: 'Morning' },
        { mood: 'Calm', scale: 5, day: '2026-12-15', timeOfDay: 'Midday' },
    ];

    for (const invalidEntry of invalidEntries) {
        const response = await request(app)
            .post('/api/journalEntries')
            .send(invalidEntry);

        assert.equal(response.status, 400);
        assert.deepEqual(response.body, { error: 'Invalid journal entry' });
    }
});

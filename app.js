import path from 'node:path';
import express from 'express';
import swaggerUi from 'swagger-ui-express';
import cookieParser from 'cookie-parser';

// The Express app is defined in this file and exported at the end.
// index.js imports it to start the server; the tests in test/ import it
// to send requests without starting a real server.
const app = express();

// Parse JSON request bodies (needed for POST / PUT requests with JSON data).
app.use(express.json());

// Use cookie parser
app.use(cookieParser());

// Serve the frontend (HTML, CSS, JavaScript, images) from the public folder.
// import.meta.dirname is the folder of this file, so this also works
// when the app is started from another folder (e.g., on Azure).
app.use(express.static(path.join(import.meta.dirname, 'public')));

// API documentation: serve openapi.yaml and show it with Swagger UI at /api-docs
app.get('/openapi.yaml', (req, res) => {
    res.sendFile(path.join(import.meta.dirname, 'openapi.yaml'));
});
const docsOptions = { swaggerOptions: { url: '/openapi.yaml' } };
app.use('/api-docs', swaggerUi.serveFiles(null, docsOptions), swaggerUi.setup(null, docsOptions));

// Status endpoint: a simple way to check if the server is running.
// It is documented in openapi.yaml.
app.get('/api/status', (req, res) => {
    res.json({ status: 'ok' });
});

// Journal entries and route
const journalEntries = [
    { id: 1, mood: 'Calm', scale: 8, day: "2026-12-14", timeOfDay: 'Morning' },
    { id: 2, mood: 'Anxious', scale: 6, day: "2026-12-14", timeOfDay: 'Afternoon' },
    { id: 3, mood: 'Anxious', scale: 3, day: "2026-12-14", timeOfDay: 'Evening' },
    { id: 4, mood: 'Calm', scale: 4, day: "2026-12-14", timeOfDay: 'Night' },
];
let nextJournalEntryId = Math.max(...journalEntries.map((entry) => entry.id)) + 1;
const timeOfDayOptions = ['Morning', 'Afternoon', 'Evening', 'Night'];

function isValidDay(day) {
    if (typeof day !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(day)) {
        return false;
    }

    const date = new Date(`${day}T00:00:00.000Z`);
    return !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === day;
}

app.get('/api/journalEntries', (req, res) => { res.json(journalEntries);});

app.post('/api/journalEntries', (req, res) => {
    const { mood, scale, day, timeOfDay } = req.body ?? {};
    const hasObjectBody = req.body !== null
        && typeof req.body === 'object'
        && !Array.isArray(req.body);

    if (!hasObjectBody
        || typeof mood !== 'string'
        || mood.trim() === ''
        || !Number.isInteger(scale)
        || scale < 1
        || scale > 10
        || !isValidDay(day)
        || !timeOfDayOptions.includes(timeOfDay)) {
        return res.status(400).json({ error: 'Invalid journal entry' });
    }

    const entry = {
        id: nextJournalEntryId++,
        mood: mood.trim(),
        scale,
        day,
        timeOfDay,
    };
    journalEntries.push(entry);

    return res.status(201).json(entry);
});

app.get('/api/journalEntries/:id', (req, res) => {
    const id = Number(req.params.id);
    const entry = journalEntries.find((journalEntry) => journalEntry.id === id);

    if (!entry) {
        return res.status(404).json({ error: 'Journal entry not found' });
    }

    return res.json(entry);
});

// Cookies
app.get('/api/cookies', (req, res) => {
    // Read cookies
    let counter = req.cookies['visitCounter'];
    console.log("Current counter value: ", counter);
    if (isNaN(counter)) counter = 0;
    counter++; // increase
    console.log("New counter value: ", counter);
    // Set cookie
    res.cookie('visitCounter', counter, {
        maxAge: 2 * 60 * 60 * 1000, // 2h
        httpOnly: true, // not readable by JS in browser
        sameSite: 'lax', // not sent with forms, iamges or fetch from other sites
        // secure: true, // only send via HTTPS (to be enabled when deployed)
    });
    res.send(`Cookie was set to ${counter}`);
});

export default app;

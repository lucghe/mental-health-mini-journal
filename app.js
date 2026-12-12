import path from 'node:path';
import express from 'express';
import swaggerUi from 'swagger-ui-express';

// The Express app is defined in this file and exported at the end.
// index.js imports it to start the server; the tests in test/ import it
// to send requests without starting a real server.
const app = express();

// Parse JSON request bodies (needed for POST / PUT requests with JSON data).
app.use(express.json());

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

// TODO: add your own routes here.

export default app;

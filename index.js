import app from './app.js';

// Use the port assigned by the hosting environment (e.g., Azure),
// or 3000 when running on your own computer.
const port = process.env.PORT || 3000;

app.listen(port, () => {
    console.log(`Menty-Heal: Mental Health Mini-Journal running at http://localhost:${port}`);
    console.log(`API documentation at http://localhost:${port}/api-docs`);
});

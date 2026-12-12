# Project Instructions for AI Coding Agents

## Project

Menty-Heal - a mental health mini journal: a Node.js + Express 5 web app with a JSON API documented in `openapi.yaml` and a plain HTML/CSS/JavaScript frontend in `public/`. This is a course project for beginners, who must be able to understand and explain all of the code.

Health topic of this app: Helps you spot daily emotional patterns by tracking your mood, its 1–10 intensity scale and the time of day.

## Commands

- `npm install`: install dependencies
- `npm run dev`: start the server with auto-restart at http://localhost:3000
- `npm test`: run the tests in `test/` (node:test + supertest)
- `npm run lint`: check the code with ESLint

## Project Structure

- `app.js`: Express app with all routes (exported for the tests)
- `index.js`: starts the server
- `openapi.yaml`: API specification, shown at `/api-docs`
- `public/`: frontend (served as static files)
- `test/`: automated tests

## Rules

- JavaScript with ES modules. No TypeScript, no frontend frameworks, no build step.
- Prefer Node.js built-ins (`node:test`, `fetch`). Ask before adding any new npm dependency.
- `openapi.yaml` is the contract: update the spec first, then keep routes and spec in sync.
- Every new endpoint needs tests in `test/`, including error cases. Run `npm run lint` and `npm test` before finishing.
- Never hardcode secrets such as API keys; read configuration from `process.env`.
- Use only synthetic example data. Never add real personal or patient data.
- Keep the code simple and readable for beginners. Add short comments that explain why.
- Work in small steps and summarize what you changed.

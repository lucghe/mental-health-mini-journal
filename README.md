# Menty-Heal: Mental Health Mini-Journal

Menty-Heal: Mental Health Mini-Journal helps you spot daily emotional patterns by tracking your primary mood and its intensity on a scale 1–10, as well as the date and time of day.


- **Author:** Lucian-Viorel Gheorghita
- **Live URL:** https://cd261516-11428.node.ustp.cloud

All data in this app is synthetic example data.

## Getting Started

Requirements: [Node.js](https://nodejs.org/) (LTS version) and Git. Alternative without local installation: open the repository in GitHub Codespaces.

```
npm install
npm test
npm run dev
```

Then open http://localhost:3000 in your browser. The API documentation is available at http://localhost:3000/api-docs.

| Command | What it does |
|---|---|
| `npm start` | Start the server |
| `npm run dev` | Start the server and restart it automatically when you save a file |
| `npm test` | Run the automated tests in `test/` |
| `npm run lint` | Check the code for common mistakes |

## API Overview

The full OpenAPI specification is in [`openapi.yaml`](./openapi.yaml) and Swagger UI is available at http://localhost:3000/api-docs.

| Method | Path | Description |
|---|---|---|
| GET | `/api/status` | Check if the server is running |
| GET | `/api/journalEntries` | Get all journal entries |
| GET | `/api/journalEntries/:id` | Get a journal entry by numeric ID |
| GET | `/api/cookies` | Increment and set the `visitCounter` cookie |

## AI Log

- **Tools used:** GitHub Copilot in VS Code
- **Key prompts:**
  - "Explain the structure of this project."
  - "Extend openapi.yaml with a route to get a specific journal entry from our Menty-Heal logs."
  - "Document the API in the README."
  - "Please add tests for everything."
- **Testing collaboration:** I asked the AI to broaden the tests to cover the app. It reviewed the existing routes and tests, then expanded `test/app.test.js` to cover the frontend, API documentation, journal endpoints, and cookie behavior, including error cases. We verified the changes by running `npm test` and `npm run lint`; both passed.
- **What the AI got wrong:** The AI initially added the specific journal-entry route but did not update the README API overview in that step. I noticed the remaining placeholder and asked the AI to document the API in the README. The AI then added the route to the README.

## License

Released under the MIT license; see the LICENSE file. Based on a template from the University of Applied Sciences St. Pölten (USTP).

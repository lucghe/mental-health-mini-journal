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

TODO: keep this short (max. half a page).

- **Tools used:** (e.g., GitHub Copilot in VS Code, agent mode, model …)
- **Key prompts:** 3–5 prompts that shaped your project
- **What the AI got wrong:** at least one example, and how you noticed and fixed it

## License

Released under the MIT license; see the LICENSE file. Based on a template from the University of Applied Sciences St. Pölten (USTP).

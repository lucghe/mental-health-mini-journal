# Menty-Heal: Mental Health Mini-Journal

Menty-Heal: Mental Health Mini-Journal helps you spot daily emotional patterns by tracking your primary mood and its intensity on a scale 1–10, as well as the date and time of day.


- **Author:** Lucian-Viorel Gheorghita
- **Live URL:** https://cd261516-11428.node.ustp.cloud

All data in this app is synthetic example data.

The frontend lets you add a journal entry with its mood, intensity, date, and time of day. Entries are stored in memory and are reset when the server restarts.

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

On every push, GitHub Actions installs dependencies with `npm ci` and runs lint and tests. See [the CI workflow](./.github/workflows/ci.yml).

## API Overview

The full OpenAPI specification is in [`openapi.yaml`](./openapi.yaml) and Swagger UI is available at http://localhost:3000/api-docs.

To add an entry, send JSON containing `mood`, `scale` (an integer from 1 to 10), `day` (a date in `YYYY-MM-DD` format), and `timeOfDay` (`Morning`, `Afternoon`, `Evening`, or `Night`). The API returns the created entry with status `201`; invalid fields return `400`.

| Method | Path | Description |
|---|---|---|
| GET | `/api/status` | Check if the server is running |
| GET | `/api/journalEntries` | Get all journal entries |
| POST | `/api/journalEntries` | Add a journal entry |
| GET | `/api/journalEntries/:id` | Get a journal entry by numeric ID |
| GET | `/api/cookies` | Increment and set the `visitCounter` cookie |

## AI Log

- **Tools used:** GitHub Copilot in VS Code
- **Key prompts:**
  - "Extend openapi.yaml with a route to get a specific journal entry from our Menty-Heal logs."
  - "Document the API in the README."
  - "Please add tests for everything."
  - "Create a CI workflow to run npm ci, lint, and tests on every push."
  - "Extend the UI so I can add a journal entry through the API."
- **Testing collaboration:** I asked the AI to broaden the tests to cover the app and the new journal-entry feature. It added coverage for the frontend form, valid and invalid API submissions, and existing routes. We verified the changes by running `npm test` and `npm run lint`; both passed.
- **What the AI got wrong:** The AI initially added the specific journal-entry route without updating the README API overview. I noticed and asked it to document the API. Later, the AI used the word "reading" in the new form even though the app calls these records journal entries. I pointed this out, and the AI updated the form and messages to use the app's terminology.

## License

Released under the MIT license; see the LICENSE file. Based on a template from the University of Applied Sciences St. Pölten (USTP).

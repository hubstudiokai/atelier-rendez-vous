# AGENTS.md

A small web app for a workshop's appointments. It holds no real data.

- `src/app.js` answers `/` and `/health`.
- `server.js` starts the app on port 3000.
- `test/` holds the tests, run with Node's own test runner.

## Rules

1. Node 24 and its standard library only. Add no dependency.
2. Run `npm test` and `npm run lint` before you finish: both must pass.
3. The page's text is in French. Code and comments are in English.
4. Never change `.github/workflows/` or the manifest's folder: a person reviews those.
5. `main` starts each test run at a fixed commit: change it only with its tests.

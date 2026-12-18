# Contributing to FORGED

Read the [Code of Conduct](CODE_OF_CONDUCT.md) and follow the [local alpha quick start](README.md#playable-alpha-quick-start). Use Node 22 or 24, npm 10 or 11, Docker Compose and a fresh local database. Never test against production. See the [architecture guide](docs/ARCHITECTURE.md) before changing multiplayer or persistence.

- Discuss large changes in an issue first. For bugs, include the commit, OS/browser, mode, expected and actual behavior, and redacted evidence. Send security reports privately using [SECURITY.md](SECURITY.md).
- Keep pull requests focused. Link the issue, include tests, and say what you could not verify. Run `npm run typecheck`, `npm run lint`, and the relevant checks: `npm test` for the engine or `npm run test:behavior` for broader behavior.
- For desktop PvP, use two separate local browser sessions. Record the viewport and check lobby, mulligan, turn/priority behavior, reconnect and result.
- Do not add credentials, production data, or assets you do not have permission to contribute.

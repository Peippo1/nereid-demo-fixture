# Nereid Demo Fixture

A deliberately small public repository for deterministic Nereid delivery runs. It has no credentials, deployment target, or external services.

Each demo starts from a GitHub issue, runs in a disposable worktree, adds focused behavior and tests, and opens a pull request for human review. Nereid never merges.

```bash
npm install
npm test
npm run format:check
```

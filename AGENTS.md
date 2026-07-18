# Fixture repository rules

- Keep changes scoped to the linked GitHub issue.
- Use Node's built-in test runner and add a regression test for behavior changes.
- Do not add network access, secrets, deployment configuration, or new runtime dependencies.
- Run `npm test` and `npm run format:check` before completing the task.
- Never merge a pull request. Nereid records evidence for a human reviewer.

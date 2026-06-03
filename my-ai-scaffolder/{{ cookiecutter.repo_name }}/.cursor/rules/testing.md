# Testing Rules

- Keep backend tests under `backend/tests/`.
- Start with focused route and ability tests.
- Verify simple contracts first, such as health endpoints.
- Test router behavior and ability behavior separately when the project grows.
- Add new tests close to the behavior being introduced.
- Avoid building heavy abstractions around a small test suite.

# Backend Conventions

- Use clear Python type hints.
- Keep imports simple and avoid circular dependencies.
- Keep router modules thin and free of business logic.
- Do not create `backend/app/`; use `backend/src/`.
- Keep HTTP routers under `backend/src/internal/http/`.
- Keep application capabilities under `backend/src/abilities/`.
- Keep shared models, ports, and errors under `backend/src/cognition/`.
- Keep infrastructure and adapters under `backend/src/internal/`.
- Return small explicit response models where helpful.
- Keep application logic independent from FastAPI and future external frameworks.

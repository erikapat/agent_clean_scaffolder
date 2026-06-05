# Backend Conventions

- Use clear Python type hints.
- Keep imports simple and avoid circular dependencies.
- Keep router modules thin and free of business logic.
- Do not create `backend/app/`; use `backend/src/`.
- Keep HTTP routers under `backend/src/internal/http/`.
- Keep application capabilities under `backend/src/abilities/`.
- Do not create generic `ports.py` files.
- Keep shared concepts, memory contracts, models, and exceptions under `backend/src/cognition/`.
- Keep infrastructure and adapters under `backend/src/internal/`.
- Keep concrete repositories under `backend/src/internal/repositories/`.
- Keep external service gateways in `backend/src/internal/gateways.py`.
- Keep future agent runtime wiring in `backend/src/internal/agent.py`.
- Return small explicit response models where helpful.
- Keep application logic independent from FastAPI and future external frameworks.

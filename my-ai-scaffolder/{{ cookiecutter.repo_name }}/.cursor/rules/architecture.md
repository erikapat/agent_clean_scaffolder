# Architecture Rules

- Keep `backend/src/` as the Python application root.
- Treat HTTP as an inbound adapter under `backend/src/internal/http/`.
- Keep FastAPI routers in `backend/src/internal/http/`.
- Keep business logic out of routers.
- Do not let FastAPI define application structure.
- Add abilities under `backend/src/abilities/`.
- Keep shared framework-independent concepts in `backend/src/cognition/`.
- Keep concrete integrations, repositories, gateways, DI containers, and channels under `backend/src/internal/`.
- Add future Slack, WhatsApp, CLI, or other channels as inbound adapters.
- If LangGraph is introduced later, place it behind a port as an adapter.
- Prefer stable contracts over tool-specific coupling.
- Do not remove or sideline `docs/` or `.cursor/rules/`; they are part of the scaffold architecture.

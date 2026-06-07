# Architecture Rules

- Keep `backend/src/` as the Python application root.
- Do not add generic `ports.py` modules.
- Do not create `backend/src/internal/http/` or `backend/src/internal/channels/` in this baseline scaffold.
- Keep the health endpoint directly in `backend/src/main.py` until richer ability structure is introduced.
- Do not let FastAPI define application structure.
- Add abilities under `backend/src/abilities/`.
- Keep shared framework-independent concepts and stable contracts in `backend/src/cognition/`.
- Do not import from `backend/src/internal/` inside `backend/src/cognition/`.
- Keep concrete integrations, repositories, gateways, DI containers, and channels under `backend/src/internal/`.
- Use `backend/src/internal/repositories/` for concrete repository implementations.
- Use `backend/src/internal/gateways.py` for external service gateways.
- Use `backend/src/internal/agent.py` for future agent runtime wiring.
- Add future Slack, WhatsApp, CLI, or other channels only when the scaffold gains real ability-specific structure.
- If LangGraph is introduced later, place it behind a stable cognition-level contract as an adapter.
- Prefer stable contracts over tool-specific coupling.
- Do not remove or sideline `docs/` or `.cursor/rules/`; they are part of the scaffold architecture.

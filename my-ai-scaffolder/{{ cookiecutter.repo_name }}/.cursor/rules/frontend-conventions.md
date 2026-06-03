# Frontend Conventions

- Keep frontend code simple until real features exist.
- Centralize backend calls in `frontend/lib/api.ts`.
- Keep shared frontend response types in `frontend/lib/types.ts`.
- Use `NEXT_PUBLIC_API_BASE_URL` for backend reachability.
- Treat the backend as an HTTP adapter consumer, not as a place to mirror backend business logic.
- Prefer small components with explicit props and behavior.

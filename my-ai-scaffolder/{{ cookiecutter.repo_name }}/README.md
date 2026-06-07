# {{ cookiecutter.project_name }}

This is a generated full-stack AI scaffold application. It keeps the backend and frontend in the same project so you can start from one runnable baseline.

## What’s Included

This project contains:

- FastAPI backend
- Next.js frontend
- one root `docker-compose.yml`
- separate backend and frontend Dockerfiles
- a minimal health-check flow
- lightweight architecture guidance
- Cursor rules

## Runtime Requirements

- Backend: Python `3.12+`
- Frontend: Node `{{ cookiecutter.node_version }}`
- Docker and Docker Compose

Backend and frontend use separate Dockerfiles because they run on different runtimes:

- backend: Python / FastAPI
- frontend: Node / Next.js

## Run the App

```bash
docker compose up --build
```

## URLs

- frontend: `http://localhost:{{ cookiecutter.frontend_port }}`
- backend API: `http://localhost:{{ cookiecutter.backend_port }}`
- backend docs: `http://localhost:{{ cookiecutter.backend_port }}/docs`
- backend health: `http://localhost:{{ cookiecutter.backend_port }}/health`

## Test the Backend

```bash
cd backend
pytest
```

If you prefer Poetry:

```bash
poetry run pytest
```

If you prefer `uv`:

```bash
uv run pytest
```

## Quick Manual Check

```bash
curl http://localhost:{{ cookiecutter.backend_port }}/health
```

Expected response:

```json
{"status":"ok"}
```

## Architecture at a Glance

- `backend/src/cognition` contains shared concepts, memory contracts, models, and exceptions
- `backend/src/abilities` is reserved for capabilities and use cases
- `backend/src/internal` contains infrastructure and adapters
- `backend/src/internal/repositories` is reserved for concrete repository and memory implementations
- `backend/src/internal/gateways.py` is reserved for external service gateways
- `backend/src/internal/agent.py` is reserved for future agent runtime wiring
- The health endpoint currently lives in `backend/src/main.py` to keep the baseline scaffold minimal
- Ability-specific structure can be added later under `abilities/<ability_name>/` with `capabilities.py` or `percepts.py`, plus nested `cognition/` and `internal/`

## Before Adding Features

Make sure this baseline works first:

- Docker Compose starts from the project root
- the backend responds on `/health`
- the frontend loads and reaches the backend
- backend tests pass

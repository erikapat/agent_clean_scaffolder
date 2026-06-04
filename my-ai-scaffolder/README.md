# My AI Scaffolder

`my-ai-scaffolder` is a reusable full-stack AI application scaffolder. It generates a minimal monorepo-style project that is ready to run before any real product features are added.

## What It Generates

The generated project includes:

- FastAPI backend
- Next.js frontend
- Docker Compose orchestration
- lightweight Clean / Hexagonal-inspired boundaries
- starter architecture docs
- Cursor rules
- a minimal health-check baseline

## Structure

The scaffold now uses a native Cookiecutter output root:

```text
my-ai-scaffolder/
  cookiecutter.json
  README.md
  {{ cookiecutter.repo_name }}/
```

After instantiation, the generated application should be runnable with Docker Compose.

## Template Variables

The scaffold includes `cookiecutter.json` for common project metadata:

- `project_name`
- `repo_name`
- `project_description`
- `backend_port`
- `frontend_port`
- `author_name`
- `python_version`
- `node_version`

## Prerequisites

- Python installed locally
- Docker and Docker Compose available
- Cookiecutter installed
- For the generated backend, Python `3.12+` is required

Install Cookiecutter if needed:

```bash
pip install cookiecutter
```

## Generate a New Project

Generate a project from the scaffolder:

```bash
cookiecutter ./my-ai-scaffolder
```

Example values:

```text
project_name: Qualifier Agent App
repo_name: qualifier-agent-app
backend_port: 8000
frontend_port: 3000
author_name: Your Name
python_version: 3.12
node_version: 20
```

After generation:

```bash
cd qualifier-agent-app
```

## Run the Generated Project

Run the generated full-stack app:

```bash
docker compose up --build
```

Expected URLs:

- Backend: `http://localhost:8000`
- Health endpoint: `http://localhost:8000/health`
- Frontend: `http://localhost:3000`

## First Milestone Validation

Manual backend check:

```bash
curl http://localhost:8000/health
```

Expected response:

```json
{"status":"ok"}
```

Backend tests:

```bash
cd backend
pytest
```

Or, if the project uses Poetry:

```bash
poetry run pytest
```

Or, if the project uses `uv`:

```bash
uv run pytest
```

## Milestone 1 Validation

- [ ] Cookiecutter generates a project folder using `repo_name`
- [ ] The generated project contains `backend`, `frontend`, `docs`, `.cursor`, `docker-compose.yml`, and `README.md`
- [ ] The generated backend uses `backend/src/`
- [ ] The generated backend does not use `backend/app/`
- [ ] `docker compose up --build` works from the generated project root
- [ ] `GET /health` returns `{"status":"ok"}`
- [ ] The frontend loads at `http://localhost:3000`
- [ ] The frontend calls the backend health endpoint successfully
- [ ] Backend tests pass

## What Should Work Before Adding Features

Before adding new capabilities, confirm that:

- the project generates cleanly with Cookiecutter
- Docker Compose starts both services from the generated root
- the backend responds on `/health`
- the frontend reaches the backend successfully
- the docs and `.cursor/rules/` are present as first-class project guidance

## Notes

This scaffold intentionally starts smaller than a feature-complete AI application. It provides one working baseline so the first engineering step is validating the foundation, not debugging a half-built feature stack.

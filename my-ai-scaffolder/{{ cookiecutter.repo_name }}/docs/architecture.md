# Architecture

## Purpose of the Scaffold

This scaffold generates a minimal full-stack AI application baseline, not a finished product. It establishes a stable monorepo structure with:

- one generated project root
- one FastAPI backend
- one Next.js frontend
- one root `docker-compose.yml`
- clear seams for future abilities and adapters
- first-class `docs/` guidance for human developers
- first-class `.cursor/rules/` guidance for coding agents

## Application Architecture vs Future Agent Architecture

Application architecture defines how the codebase is organized and how capabilities are invoked.

Future agent architecture defines how a given ability may eventually be orchestrated internally, for example with a workflow runtime, graph runtime, or vendor SDK.

The scaffold keeps those concerns separate so future tooling does not dictate the entire application structure.

## Why `backend/src/` Is the Backend Root

`backend/src/` makes the Python application root explicit and keeps application code separate from:

- packaging files
- Docker files
- tests
- future operational assets

This helps keep imports predictable and makes the backend layout easier to extend over time.

## Why HTTP Lives Under `internal/http/`

HTTP is an implementation detail of how the backend is triggered today. It is not the application itself.

By placing FastAPI routers under `backend/src/internal/http/`, the scaffold makes it clear that HTTP is an inbound adapter rather than the core architecture.

Routers should only translate HTTP requests into calls into application capabilities. Business logic should not live in routers.

## Why HTTP Is an Inbound Adapter

The frontend currently calls the backend through HTTP, but that is only one entrypoint.

Later, the same application abilities could be triggered by:

- Slack
- WhatsApp
- CLI
- scheduled jobs
- background workers

Those channels would also be inbound adapters.

## Role of `cognition/`

`backend/src/cognition/` contains shared concepts that should remain independent from frameworks:

- concepts
- models
- memory-related contracts
- exceptions
- other stable application-facing contracts

These are the pieces you want to keep stable as adapters change.

`cognition/` must not import from `internal/`.

## Role of `abilities/`

`backend/src/abilities/` is reserved for use cases, agent abilities, and application capabilities.

Each ability should represent what the application does, not how a framework or vendor happens to execute it.

## Role of `internal/`

`backend/src/internal/` holds operational and framework-facing pieces such as:

- inbound adapters like HTTP
- future non-HTTP channels
- dependency wiring
- repositories
- gateways
- integrations
- DI containers
- concrete adapters around external tools

This is where concrete implementations live.

In this scaffold:

- `backend/src/internal/http/` contains HTTP inbound adapters
- `backend/src/internal/channels/` is reserved for future non-HTTP inbound adapters
- `backend/src/internal/repositories/` is reserved for concrete repository or memory implementations
- `backend/src/internal/gateways.py` is reserved for external service clients or gateways
- `backend/src/internal/agent.py` is reserved for future agent runtime wiring

## Why `docs/` and `.cursor/rules/` Are First-Class

The scaffold does not treat architecture guidance as optional documentation.

- `docs/` explains the architecture in human-readable terms
- `.cursor/rules/` gives operational constraints to coding agents

Both are part of the generated project because the scaffold should encode how the project is meant to evolve, not only how it runs on day one.

## Why External Tools Should Not Become the Architecture

Frameworks and vendors change faster than the application intent.

If FastAPI, Slack, WhatsApp, LangGraph, or any future tool becomes the architecture, replacing it later becomes expensive and invasive.

This scaffold avoids that by treating external tools as adapters around stable application boundaries.

If LangGraph is introduced later, it should appear as an adapter behind a stable cognition-level contract rather than as a new center of the backend structure.

## Docker as a Stable Project Entry Point

The root `docker-compose.yml` remains the primary entry point for running the generated project:

```bash
docker compose up --build
```

That root workflow should keep working as new abilities and adapters are added.

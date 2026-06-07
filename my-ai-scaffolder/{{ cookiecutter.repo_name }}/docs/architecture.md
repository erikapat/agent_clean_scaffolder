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

## Why the Health Endpoint Lives in `main.py` for Now

This scaffold follows the stricter backend template shape and does not create early HTTP or channel adapter folders yet.

For the baseline milestone, the health endpoint lives directly in `backend/src/main.py` to keep the generated project minimal while still runnable.

When richer capabilities are added later, inbound adapter structure can be introduced in the same style as the reference template.

## How Entry Channels Fit Later

The frontend currently reaches the backend through HTTP, but this baseline scaffold does not create explicit HTTP or channel folders yet.

As the scaffold evolves toward richer abilities, additional inbound structures could be introduced for:

- HTTP
- Slack
- WhatsApp
- CLI
- webhooks

Those should be added later only when the ability structure needs them.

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

Ability-specific structure can be added later following the reference pattern:

- `abilities/<ability_name>/capabilities.py` or `abilities/<ability_name>/percepts.py`
- `abilities/<ability_name>/cognition/`
- `abilities/<ability_name>/internal/`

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

- `backend/src/internal/repositories/` is reserved for concrete repository or memory implementations
- `backend/src/internal/gateways.py` is reserved for external service clients or gateways
- `backend/src/internal/agent.py` is reserved for future agent runtime wiring

No `internal/http/` or `internal/channels/` folders are created yet in this stricter baseline template.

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

# Adding a Feature

## Add a New Ability

Create a new folder under `backend/src/abilities/` for the application capability you are adding.

Example:

- `backend/src/abilities/lead_intake/`

## Add Schemas

If the ability needs feature-specific request or response shapes, place them inside that ability folder.

Shared cross-ability concepts and models should live in `backend/src/cognition/`.

Do not move shared concepts into routers or framework-specific modules just because the first caller happens to be HTTP.

## Add Stable Contracts

Stable application-facing contracts should be placed in `backend/src/cognition/` when they are shared across capabilities.

Memory-related contracts can live under `backend/src/cognition/memory/`.

If a future tool such as LangGraph is needed, define the contract first and add the implementation later behind that contract.

## Add Infrastructure Adapters

Concrete adapters should live under `backend/src/internal/` or an ability-scoped internal folder when the implementation is tightly coupled to one ability.

Examples:

- HTTP adapters in `backend/src/internal/http/`
- future channel adapters in `backend/src/internal/channels/`
- concrete repositories in `backend/src/internal/repositories/`
- external service gateways in `backend/src/internal/gateways.py`
- future runtime wiring in `backend/src/internal/agent.py`

Keep those implementations replaceable. External tools should support the architecture, not redefine it.

## Add HTTP or Other Channel Adapters

When exposing a new ability:

- add an HTTP router under `backend/src/internal/http/` if it should be callable over HTTP
- add a channel adapter under `backend/src/internal/channels/` if it should be callable from Slack, CLI, or another channel

Keep those adapters thin. They should translate transport concerns into calls to the ability boundary.

Do not place business rules in routers or channel handlers.

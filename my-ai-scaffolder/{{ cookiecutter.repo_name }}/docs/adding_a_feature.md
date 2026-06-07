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

- concrete repositories in `backend/src/internal/repositories/`
- external service gateways in `backend/src/internal/gateways.py`
- future runtime wiring in `backend/src/internal/agent.py`

Keep those implementations replaceable. External tools should support the architecture, not redefine it.

## Add Ability-Specific Structure Later

When the scaffold grows beyond the health-check baseline, add structure under:

- `backend/src/abilities/<ability_name>/capabilities.py` or `percepts.py`
- `backend/src/abilities/<ability_name>/cognition/`
- `backend/src/abilities/<ability_name>/internal/`

Add transport-specific or runtime-specific layers only when an actual ability requires them.

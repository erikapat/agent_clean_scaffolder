# Backend

This backend uses FastAPI with `src/` as the application root.

It requires Python `3.12+`.

- `src/abilities/`: reserved for abilities and use cases
- `src/cognition/`: shared concepts, models, memory contracts, and exceptions
- `src/internal/repositories/`: reserved for concrete repository implementations
- `src/internal/gateways.py`: reserved for external service gateways
- `src/internal/agent.py`: reserved for future agent runtime wiring

The baseline scaffold keeps the health endpoint directly in `src/main.py` until ability-specific adapter structure is introduced later.

## Run Locally

```bash
pip install .
uvicorn src.main:app --reload
```

## Test

```bash
pytest
```

# Backend

This backend uses FastAPI with `src/` as the application root.

It requires Python `3.12+`.

- `src/internal/http/`: inbound HTTP adapters
- `src/internal/channels/`: reserved for future non-HTTP inbound adapters
- `src/abilities/`: reserved for abilities and use cases
- `src/cognition/`: shared models, ports, and errors

## Run Locally

```bash
pip install .
uvicorn src.main:app --reload
```

## Test

```bash
pytest
```

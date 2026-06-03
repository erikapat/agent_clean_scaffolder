# Docker Rules

- Keep one `docker-compose.yml` at the generated project root.
- Use separate Dockerfiles for backend and frontend runtimes.
- Keep container startup commands simple and explicit.
- Make the generated project runnable from the root with `docker compose up --build`.
- Preserve the root Compose workflow when adding adapters or abilities.

# agent_clean_scaffolder

Repositorio para construir `my-ai-scaffolder`, un scaffolder reusable de aplicaciones AI full-stack.

## Contenido

El scaffolder vive en:

```text
my-ai-scaffolder/
```

Ahí están:

- `cookiecutter.json`
- el `README.md` del scaffolder
- la plantilla `{{ cookiecutter.repo_name }}/` del proyecto generado

## Uso rápido

Instala Cookiecutter si hace falta:

```bash
pip install cookiecutter
```

Genera un proyecto desde el scaffolder:

```bash
cookiecutter ./my-ai-scaffolder
```

Luego entra al proyecto generado y levántalo:

```bash
cd <repo_name_generado>
docker compose up --build
```

## Nota

La documentación principal del scaffolder está en:

```text
my-ai-scaffolder/README.md
```

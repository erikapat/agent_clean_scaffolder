# agent_clean_scaffolder

Repository for building `my-ai-scaffolder`, a reusable full-stack AI application scaffolder.

## Contents

The scaffolder lives in:

```text
my-ai-scaffolder/
```

It contains:

- `cookiecutter.json`
- the scaffolder `README.md`
- the generated project template at `{{ cookiecutter.repo_name }}/`

## Quick Start

Install Cookiecutter if needed:

```bash
pip install cookiecutter
```

Generate a project from the scaffolder:

```bash
cookiecutter ./my-ai-scaffolder
```

Then enter the generated project and start it:

```bash
cd <generated_repo_name>
docker compose up --build
```

## Note

The main scaffolder documentation is in:

```text
my-ai-scaffolder/README.md
```

# Replacing an Adapter

## Purpose

This scaffold is designed so adapters can change without forcing the rest of the application to change with them.

## Current Baseline

Today, the scaffold keeps the health endpoint directly in `backend/src/main.py` instead of creating explicit adapter folders too early.

Later, when real abilities exist, you could introduce entry-specific structures such as:

- HTTP-facing modules
- Slack-facing modules
- WhatsApp-facing modules
- CLI-facing modules

Those entrypoints should trigger the same abilities without making any one framework the center of the architecture.

The key idea is that the application capability stays stable while the entry channel changes.

## Internal Adapter Example

You might begin with a simple mock adapter today and later replace it with:

- a LangGraph-based orchestration adapter
- a workflow engine adapter
- a vendor SDK adapter

The replacement should happen behind stable cognition-level contracts and adapters, not by rewriting the ability boundary.

That same rule applies to repositories, gateways, and integrations in `backend/src/internal/`.

In this scaffold, stable contracts live in `backend/src/cognition/`, while concrete implementations live in `backend/src/internal/`.

## Rule of Thumb

- keep application contracts stable
- replace adapters behind those contracts
- avoid letting any framework become the architecture
- keep the root `docker-compose.yml` workflow intact as adapters evolve

"""Dependency wiring for runtime implementations."""

from src.settings import Settings, get_settings


def get_settings_container() -> Settings:
    return get_settings()

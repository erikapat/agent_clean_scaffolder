from functools import lru_cache

from pydantic import Field
from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    cors_origins: list[str] = Field(
        default_factory=lambda: [
            "http://localhost:{{ cookiecutter.frontend_port }}",
            "http://127.0.0.1:{{ cookiecutter.frontend_port }}",
        ]
    )

    model_config = SettingsConfigDict(
        env_prefix="APP_",
        env_file=".env",
        env_file_encoding="utf-8",
    )


@lru_cache
def get_settings() -> Settings:
    return Settings()

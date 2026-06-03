from typing import Protocol


class Ability[InputT, OutputT](Protocol):
    def execute(self, payload: InputT) -> OutputT:
        ...

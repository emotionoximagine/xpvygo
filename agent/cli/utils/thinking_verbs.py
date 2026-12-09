# 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
"""Random "thinking" verb for the streaming spinner."""

from __future__ import annotations

import random
from typing import Final, Tuple

THINKING_VERBS: Final[Tuple[str, ...]] = (
    "Pondering",
    "Analyzing",
    "Reasoning",
    "Investigating",
    "Synthesizing",
    "Cross-checking",
)


def pick_thinking_verb(*, seed: int | None = None) -> str:
    """Pick a random verb suffixed with an ellipsis.

    Args:
        seed: Optional deterministic seed. None uses the module-level random generator.

    Returns:
        Thinking verb with a trailing ellipsis, such as Pondering….
    """

    if seed is not None:
        rng = random.Random(seed)
        return f"{rng.choice(THINKING_VERBS)}…"
    return f"{random.choice(THINKING_VERBS)}…"


__all__ = ["pick_thinking_verb", "THINKING_VERBS"]

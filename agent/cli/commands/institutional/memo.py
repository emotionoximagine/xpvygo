# 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
"""``/memo`` — Investment memo."""

from __future__ import annotations

from typing import Any

from .runner import run_playbook


def run(ctx: Any = None, *args: str) -> int:
    """Render or dispatch the ``/memo`` playbook.

    Args:
        ctx: Interactive context supplying pending_prompt.
        *args: Raw slash-command arguments.

    Returns:
        Zero after displaying the playbook card, queuing a turn, or printing the prompt.
    """
    return run_playbook("memo", ctx, *args)


__all__ = ["run"]

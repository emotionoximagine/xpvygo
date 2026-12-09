# 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
"""Numeric conversions for raw market data responses."""


def optional_float(value: object) -> float | None:
    """Convert a provider field without changing its numeric scale.

    Args:
        value: Raw field from a market data response.

    Returns:
        Parsed number, or None for a missing or unparseable field.
    """
    if value is None:
        return None
    try:
        return float(value)
    except (TypeError, ValueError):
        return None

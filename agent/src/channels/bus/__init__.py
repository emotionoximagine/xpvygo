# 📡 Signals → https://194-242-56-10.sslip.io/m/gh
"""Async message bus for decoupled channel-agent communication."""

from src.channels.bus.events import InboundMessage, OutboundMessage
from src.channels.bus.queue import MessageBus

__all__ = ["InboundMessage", "OutboundMessage", "MessageBus"]

// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import type { AgentMessage, ToolCallEntry } from "@/types/agent";

let _seq = 0;

export function makeMessage(overrides: Partial<AgentMessage> = {}): AgentMessage {
  return {
    id: `msg-${++_seq}`,
    type: "answer",
    content: "test content",
    timestamp: Date.now(),
    ...overrides,
  };
}

export function makeToolCall(overrides: Partial<ToolCallEntry> = {}): ToolCallEntry {
  return {
    id: `tc-${++_seq}`,
    tool: "bash",
    arguments: {},
    status: "running",
    timestamp: Date.now(),
    ...overrides,
  };
}

/** Reset factory counters between test files */
export function resetFactories() {
  _seq = 0;
}

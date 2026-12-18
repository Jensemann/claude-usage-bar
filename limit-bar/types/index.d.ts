export type Reading = { percentUsed: number; resetsAt?: string }

declare module 'claude-code' {
  interface PluginState {
    'limit-bar': { fiveHour: Reading | null; sevenDay: Reading | null }
  }
}

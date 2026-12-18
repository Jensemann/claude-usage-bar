import { test, expect, mock } from 'claude-code/testing'

const BAND = { component: 'AbovePrompt', props: { hasSurvey: false, isWorking: false, maxRows: 10 } } as const
const NOW = Date.parse('2026-10-16T10:00:00Z')
const SURFACES = ['terminal', 'desktop'] as const

const start = async ($: any, on: any, rateLimits: unknown[], saved: Record<string, unknown> = {}) => {
  mock.clock(on, { now: NOW })
  mock.store(on, saved)
  on('session.start', (_: unknown, e: unknown) => e)
  on('session.usage', () => ({ value: { startedAt: 0, context: { window: 200000 }, rateLimits } }))
  await $.session.start({ source: 'startup', cwd: '/tmp' })
}

const shows = async ($: any, text: RegExp) => {
  for (const surface of SURFACES) {
    const ui = await $.ui.mount({ plugin: 'limit-bar', surface, ...BAND })
    expect(await ui.find({ type: 'Text', text })).toBeDefined()
    await ui.unmount()
  }
}

test('draws the current reading', async ($, on) => {
  await start($, on, [{ kind: 'five_hour', percentUsed: 42.5, resetsAt: '2026-10-16T12:15:00Z' }])
  await shows($, /^42\.5% ↻ 2h 15m$/)
})

test('shows the bar before any reading exists', async ($, on) => {
  await start($, on, [])
  await shows($, /^–$/)
})

test('starts with the reading an earlier session stored', async ($, on) => {
  await start($, on, [], { fiveHour: { percentUsed: 61, resetsAt: '2026-10-16T10:30:00Z' } })
  await shows($, /^61% ↻ 30m$/)
})

test('a stored window past its reset counts as empty', async ($, on) => {
  await start($, on, [], { fiveHour: { percentUsed: 95, resetsAt: '2026-10-16T09:00:00Z' } })
  await shows($, /^0%$/)
})

test('draws the weekly limit beside the five-hour one, in days', async ($, on) => {
  await start($, on, [
    { kind: 'five_hour', percentUsed: 20, resetsAt: '2026-10-16T12:15:00Z' },
    { kind: 'seven_day', percentUsed: 73, resetsAt: '2026-10-19T14:00:00Z' },
  ])
  await shows($, /^20% ↻ 2h 15m$/)
  await shows($, /^73% ↻ 3d 4h$/)
})

test('keeps a stored weekly reading when only the five-hour one is reported', async ($, on) => {
  await start($, on, [{ kind: 'five_hour', percentUsed: 5 }], {
    sevenDay: { percentUsed: 48, resetsAt: '2026-10-17T11:00:00Z' },
  })
  await shows($, /^5%$/)
  await shows($, /^48% ↻ 1d 1h$/)
})

test('puts both limits on one line', async ($, on) => {
  await start($, on, [
    { kind: 'five_hour', percentUsed: 42.5, resetsAt: '2026-10-16T12:15:00Z' },
    { kind: 'seven_day', percentUsed: 73, resetsAt: '2026-10-19T14:00:00Z' },
  ])
  for (const surface of SURFACES) {
    const ui = await ($ as any).ui.mount({ plugin: 'limit-bar', surface, ...BAND })
    const band = await ui.find({ type: 'Box' })
    expect(band?.props.flexDirection).toBeUndefined()
    expect(band?.text).toMatch(/5h.*42\.5% ↻ 2h 15m.*Woche.*73% ↻ 3d 4h/)
    await ui.unmount()
  }
})

for (const [used, expected] of [[74.9, 'success'], [75, '#f97316'], [89.9, '#f97316'], [90, 'error']] as const) {
  test(`colors both bars ${expected} at ${used}%`, async ($, on) => {
    await start($, on, [{ kind: 'five_hour', percentUsed: used }, { kind: 'seven_day', percentUsed: used }])
    for (const surface of SURFACES) {
      const ui = await ($ as any).ui.mount({ plugin: 'limit-bar', surface, ...BAND })
      const drawn = JSON.stringify(await ui.find({ type: 'Box' }))
      expect(drawn.split(`"backgroundColor":"${expected}"`).length - 1).toBe(2)
      await ui.unmount()
    }
  })
}

import { atom, read, update } from 'claude-code'
import type { EngineInterface, Register, SessionRateLimit } from 'claude-code'

import type { Reading } from '../types'

const fiveHour = atom({ plugin: 'limit-bar', key: 'fiveHour' } as const, null)
const sevenDay = atom({ plugin: 'limit-bar', key: 'sevenDay' } as const, null)

const WIDTH = 12

const pick = (limits: SessionRateLimit[], kind: string): Reading | null => {
  const w = limits.find(l => l.kind === kind)
  if (!w) return null
  return w.resetsAt ? { percentUsed: w.percentUsed, resetsAt: w.resetsAt } : { percentUsed: w.percentUsed }
}

// Das 'warning' der Themes ist eher gelb, daher ein festes Orange.
const ORANGE = '#f97316'

const color = (pct: number) => (pct >= 90 ? 'error' : pct >= 75 ? ORANGE : 'success')

const duration = (mins: number) => {
  const d = Math.floor(mins / 1440)
  const h = Math.floor((mins % 1440) / 60)
  if (d > 0) return `${d}d ${h}h`
  return h > 0 ? `${h}h ${mins % 60}m` : `${mins}m`
}

const label = (w: Reading | null, now: number) => {
  if (w === null) return '–'
  if (!w.resetsAt) return `${w.percentUsed}%`
  const mins = Math.round((Date.parse(w.resetsAt) - now) / 60000)
  return mins <= 0 ? '0%' : `${w.percentUsed}% ↻ ${duration(mins)}`
}

const percent = (w: Reading | null, now: number) => {
  if (w === null || (w.resetsAt !== undefined && Date.parse(w.resetsAt) <= now)) return 0
  return Math.round(Math.min(100, Math.max(0, w.percentUsed)))
}

// Ohne neuen Messwert bleibt der letzte stehen; der Store trägt ihn in die nächste Session.
const remember = async ($: EngineInterface, limits: SessionRateLimit[]) => {
  const five = pick(limits, 'five_hour')
  const week = pick(limits, 'seven_day')
  if (five) {
    await update($, fiveHour, () => five)
    await $.store.set('fiveHour', five)
  }
  if (week) {
    await update($, sevenDay, () => week)
    await $.store.set('sevenDay', week)
  }
}

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    const result = await next(e)
    const five = (await $.store.get('fiveHour')) as Reading | undefined
    const week = (await $.store.get('sevenDay')) as Reading | undefined
    if (five) await update($, fiveHour, () => five)
    if (week) await update($, sevenDay, () => week)
    await remember($, (await $.session.usage()).rateLimits)
    return result
  })

  on('session.measure', async ($, e, next) => {
    if (e.changed.includes('rateLimits')) await remember($, e.rateLimits)
    return next(e)
  })

  on('ui.render', { component: 'AbovePrompt' }, async ($, e, next) => {
    if (e.props.hasSurvey) return next(e)

    const five = await read($, fiveHour)
    const week = await read($, sevenDay)
    const now = await $.clock.now()

    const { Box, Text } = $.ui.resolve(e)
    const isTerminal = e.surface === 'terminal'
    const height = isTerminal ? 1 : 0.3

    const row = (name: string, w: Reading | null) => {
      const pct = percent(w, now)

      return (
        <Box gap={1} alignItems="center">
          <Text dimColor>{name}</Text>
          <Box width={WIDTH} height={height} backgroundColor={isTerminal ? 'userMessageBackground' : 'promptBorder'}>
            {pct > 0 ? <Box width={`${pct}%`} height={height} backgroundColor={color(w?.percentUsed ?? 0)} /> : null}
          </Box>
          <Text dimColor>{label(w, now)}</Text>
        </Box>
      )
    }

    return (
      <Box gap={3}>
        {row('5h', five)}
        {row('Woche', week)}
      </Box>
    )
  })
}

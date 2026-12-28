import { describe, expect, it } from 'vitest'
import { DELIVERED_RESULT_LIMIT, deliveredResult } from './delivered-result'

describe('deliveredResult', () => {
  it('keeps a result within the limit whole', () => {
    const result = 'x'.repeat(DELIVERED_RESULT_LIMIT)
    expect(deliveredResult(result, 'conversation-1')).toBe(result)
    expect(deliveredResult(null, null)).toBeNull()
  })

  it('cuts a long result, says how much there was and where the whole one is', () => {
    const result = `${'a'.repeat(DELIVERED_RESULT_LIMIT - 10)}${'TAIL'.repeat(10)}`
    const shown = deliveredResult(result, 'conversation-1')!
    expect(shown.length).toBe(DELIVERED_RESULT_LIMIT)
    expect(shown.startsWith('a')).toBe(true)
    expect(shown.endsWith(`\n…（已截断，共 ${result.length} 字，完整结果见成员会话 conversation-1）`)).toBe(true)
    expect(shown).not.toContain('TAIL')
  })

  it('names the kind of conversation that kept the whole result', () => {
    const result = 'b'.repeat(DELIVERED_RESULT_LIMIT + 1)
    expect(deliveredResult(result, 'task-1', '任务会话')).toContain('完整结果见任务会话 task-1')
  })

  it('gives the length alone when no conversation has the whole result', () => {
    const result = 'c'.repeat(DELIVERED_RESULT_LIMIT + 1)
    expect(deliveredResult(result, null)).toMatch(new RegExp(`\n…（已截断，共 ${result.length} 字）$`))
  })
})

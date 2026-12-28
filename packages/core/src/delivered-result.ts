import { clip } from './chat-items'

// How much of a member's or delegated work's result a single delivery carries.
export const DELIVERED_RESULT_LIMIT = 20_000

// A finished work's result as its caller receives it. When it is cut, the note says how much
// there was and in which conversation the whole one stayed, so a missing tail is not taken for
// the end.
export function deliveredResult(result: string | null, conversationId: string | null, where = '成员会话'): string | null {
  if (result === null) return null
  return clip(result, DELIVERED_RESULT_LIMIT, conversationId ? `完整结果见${where} ${conversationId}` : '')
}

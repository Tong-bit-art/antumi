import { describe, expect, it } from 'vitest'
import { z } from 'zod'
import { SquadRun, createRpcClient, type RpcConnection } from '@antumi/protocol'
import { createMcpHandler } from './mcp-server'
import { squadToolsOverCore } from './mcp-squad-tools'

const id = (n: number) => `${String(n).padStart(8, '0')}-0000-4000-8000-000000000000`
const run = SquadRun.parse({ id: id(5), taskId: 'task', leaderConversationId: id(6), state: 'running', permissionMode: 'ask', allowBypass: false, summary: null, works: [], createdAt: 0, updatedAt: 0,
  squad: { id: id(7), name: 'Team', leaderId: id(1), archivedAt: null, createdAt: 0, updatedAt: 0, members: [
    { id: id(1), name: 'Lead', agent: 'claude', capability: 'readOnly' }, { id: id(2), name: 'Dev', agent: 'codex', capability: 'develop' }
  ] }
})
describe('squad MCP', () => {
  it('exposes coordination tools in a read-only coordinator, with only roster for members', async () => {
    const client = createRpcClient(() => {})
    const rpc: RpcConnection = { ...client, features: ['squads'], close: () => {}, closed: new Promise(() => {}) }
    const withCore = async <T>(action: (connection: RpcConnection) => Promise<T>) => action(rpc)
    const tools = squadToolsOverCore(withCore, id(6), run)
    const handler = createMcpHandler({ planOnly: true, preview: async () => {}, squad: tools })
    const list = await handler(JSON.stringify({ jsonrpc: '2.0', id: 1, method: 'tools/list' }))
    expect(JSON.stringify(list)).toContain('antumi_squad_dispatch')
    expect(JSON.stringify(list)).toContain('antumi_squad_steer')
    expect(squadToolsOverCore(withCore, id(9), run).map((tool) => tool.spec.name)).toEqual(['antumi_squad_roster'])
    const dispatch = tools.find((tool) => tool.spec.name === 'antumi_squad_dispatch')!
    expect((await dispatch.run({ memberId: 'not-an-id' })).isError).toBe(true)
  })

  it('steers a running member through core and surfaces refusals', async () => {
    const sent: { method: string; params: unknown }[] = []
    let refuse: string | null = null
    const client = createRpcClient((text) => {
      const frame = z.object({ id: z.number(), method: z.string(), params: z.unknown() }).parse(JSON.parse(text))
      sent.push(frame)
      const refused = frame.method === 'squads.steer' && refuse
      queueMicrotask(() => client.receive(JSON.stringify(refused
        ? { jsonrpc: '2.0', id: frame.id, error: { code: -32000, message: refuse, data: { reason: 'chat-no-steer' } } }
        : { jsonrpc: '2.0', id: frame.id, result: { ok: true } })))
    })
    const rpc: RpcConnection = { ...client, features: ['squads'], close: () => {}, closed: new Promise(() => {}) }
    const steer = squadToolsOverCore(async (action) => action(rpc), id(6), run).find((tool) => tool.spec.name === 'antumi_squad_steer')!
    expect(steer.spec.annotations).toMatchObject({ readOnlyHint: false, idempotentHint: false })
    const sentOk = await steer.run({ workId: id(2), text: 'Keep the API stable' })
    expect(sentOk.isError).toBe(false)
    expect(JSON.parse(sentOk.content[0]!.text)).toMatchObject({ ok: true, detail: expect.stringContaining('已送进') })
    expect(sent.at(-1)).toEqual(expect.objectContaining({ method: 'squads.steer', params: { id: id(6), workId: id(2), text: 'Keep the API stable' } }))
    refuse = '成员还在排队或启动，没有正在进行的回合，消息没有发送'
    const refused = await steer.run({ workId: id(2), text: 'Wait' })
    expect(refused.isError).toBe(true)
    expect(refused.content[0]!.text).toContain('排队')
    expect((await steer.run({ workId: 'not-an-id', text: 'x' })).isError).toBe(true)
  })
})

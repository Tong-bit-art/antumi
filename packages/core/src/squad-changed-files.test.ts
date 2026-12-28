import { execFileSync } from 'node:child_process'
import { mkdirSync, mkdtempSync, realpathSync, rmSync, symlinkSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import path from 'node:path'
import { afterEach, describe, expect, it } from 'vitest'
import type { ChatItem } from '@antumi/protocol'
import type { ConversationService } from './conversation-service'
import { squadChangedFiles, squadOutOfScope } from './squad-changed-files'

describe('squadChangedFiles', () => {
  let root: string
  afterEach(() => rmSync(root, { recursive: true, force: true }))

  it('lists a scope reached through a link to the checkout, as git names it by real path', async () => {
    root = realpathSync(mkdtempSync(path.join(tmpdir(), 'squad-files-')))
    const real = path.join(root, 'real')
    mkdirSync(path.join(real, 'api'), { recursive: true })
    execFileSync('git', ['init', '-q', real])
    writeFileSync(path.join(real, 'api', 'new.js'), 'x')
    writeFileSync(path.join(real, 'other.js'), 'y')
    const linked = path.join(root, 'linked')
    symlinkSync(real, linked)
    const task = { repos: [{ path: linked, worktreePath: linked, reference: false }] }
    const work = { scope: [path.join(linked, 'api')], conversationId: null }
    const listed = await squadChangedFiles(work, task, { chatPage: () => { throw new Error('not read') } })
    expect(listed.changedFiles).toEqual(['api/new.js'])
  })

  it('lists edit-tool paths outside a scoped work\'s directories and ignores reads and in-scope edits', async () => {
    const primary = path.join(tmpdir(), 'squad-scope-outside')
    const task = { repos: [{ path: primary, worktreePath: primary, reference: false }] }
    const work = { capability: 'develop' as const, scope: [path.join(primary, 'api')], conversationId: 'member-chat' }
    const tool = (name: string, title: string) => ({ kind: 'tool', status: 'done', name, title, diffs: [] }) as unknown as ChatItem
    const items = [
      tool('Write', path.join('api', 'new.ts')),
      tool('Write', path.join('ui', 'other.ts')),
      tool('Edit', path.join(primary, 'docs', 'guide.md')),
      tool('Read', path.join('ui', 'read.ts'))
    ]
    const chats = { chatPage: () => ({ items }) } as unknown as Pick<ConversationService, 'chatPage'>
    await expect(squadOutOfScope(work, task, chats)).resolves.toEqual({ files: [path.join('ui', 'other.ts'), path.join('docs', 'guide.md')], truncated: false })
    await expect(squadOutOfScope({ ...work, scope: null }, task, chats)).resolves.toEqual({ files: [], truncated: false })
    await expect(squadOutOfScope({ ...work, capability: 'readOnly' }, task, chats)).resolves.toEqual({ files: [], truncated: false })
  })
})

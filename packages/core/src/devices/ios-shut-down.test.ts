import { mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import path from 'node:path'
import { afterEach, beforeEach, expect, it, vi } from 'vitest'
import { onShutDown } from './ios-shut-down'

let folder = ''
beforeEach(() => { folder = mkdtempSync(path.join(tmpdir(), 'antumi-simulator-')) })
afterEach(() => rmSync(folder, { recursive: true }))

it('tells when the simulator shuts down, not when its record changes otherwise', async () => {
  let state = 'Booted'
  const stateOf = vi.fn(async () => state)
  const ended = vi.fn()
  const stop = onShutDown('U', { stateOf }, ended, folder)
  writeFileSync(path.join(folder, 'device.plist'), 'renamed')
  await vi.waitFor(() => expect(stateOf).toHaveBeenCalled(), 3_000)
  expect(ended).not.toHaveBeenCalled()
  state = 'Shutting Down'
  writeFileSync(path.join(folder, 'device.plist'), 'over')
  await vi.waitFor(() => expect(ended).toHaveBeenCalledOnce(), 3_000)
  stop()
})

it('does without a folder it cannot find', () => {
  onShutDown('U', { stateOf: async () => null }, () => {}, path.join(folder, 'none'))()
})

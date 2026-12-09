import { describe, expect, it } from 'vitest'
import { dockMaxHeight } from './dock-height'

describe('the dock above the composer', () => {
  it('takes less than half the window with the keyboard away', () => {
    expect(dockMaxHeight(800, false)).toBe(360)
  })

  it('gives the keyboard its room when it is up', () => {
    expect(dockMaxHeight(800, true)).toBe(240)
  })

  it('rounds to whole points, as a laid-out height is', () => {
    expect(dockMaxHeight(874, false)).toBe(393)
    expect(dockMaxHeight(874, true)).toBe(262)
  })
})

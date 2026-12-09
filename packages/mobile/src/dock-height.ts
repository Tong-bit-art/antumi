// The most a dock above the composer may take, so the chat keeps room to be read and the composer
// stays in reach. With the keyboard up it takes less, as the keyboard covers the lower part of the
// window.
const DOCK_SHARE = 0.45
const DOCK_SHARE_WITH_KEYBOARD = 0.3

export function dockMaxHeight(window: number, keyboardOpen: boolean): number {
  return Math.round(window * (keyboardOpen ? DOCK_SHARE_WITH_KEYBOARD : DOCK_SHARE))
}

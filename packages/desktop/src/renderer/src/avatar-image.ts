import { useEffect, useState } from 'react'
import { AVATAR_IMAGE_SIDE, MAX_AVATAR_IMAGE_BYTES, type RpcConnection } from '@antumi/protocol'
import { useCore } from './core-store'

// An id is the hash of its picture, so one fetched from any computer is the same everywhere.
const known = new Map<string, string>()
const asking = new WeakMap<RpcConnection, Map<string, Promise<boolean>>>()

function fetchImage(rpc: RpcConnection, id: string): Promise<boolean> {
  let asked = asking.get(rpc)
  if (!asked) asking.set(rpc, asked = new Map())
  let answer = asked.get(id)
  if (!answer) {
    const settled = asked
    answer = rpc.call('avatarImages.get', { id }).then(({ image }) => {
      if (image) known.set(id, image)
      return image !== null
    }, () => false).then((found) => {
      // Not there now may be there the next time it is shown.
      if (!found) settled.delete(id)
      return found
    })
    asked.set(id, answer)
  }
  return answer
}

// The picture as a data URL; null with none, until it arrives, or where this computer has no such
// picture, and the drawn face or badge shows meanwhile.
export function useAvatarImage(id: string | null | undefined): string | null {
  const rpc = useCore((state) => state.rpc)
  const [, arrived] = useState(0)
  useEffect(() => {
    if (!id || known.has(id) || !rpc?.features.includes('avatar-images')) return
    let current = true
    void fetchImage(rpc, id).then((found) => { if (current && found) arrived((count) => count + 1) })
    return () => { current = false }
  }, [rpc, id])
  return id ? known.get(id) ?? null : null
}

export function useAvatarImagesSupported(): boolean {
  return useCore((state) => state.rpc?.features.includes('avatar-images') ?? false)
}

// One just uploaded shows without being asked back for.
export function rememberAvatarImage(id: string, url: string): void {
  known.set(id, url)
}

export type CroppedImage = { data: string; url: string }

// The middle square of a picture, scaled down, so what core keeps is small whatever was picked.
// Null where the file is no picture this window can read.
export async function cropAvatarImage(file: Blob): Promise<CroppedImage | null> {
  let bitmap: ImageBitmap
  try { bitmap = await createImageBitmap(file) } catch { return null }
  const side = Math.min(bitmap.width, bitmap.height)
  const size = Math.min(AVATAR_IMAGE_SIDE, side)
  const canvas = new OffscreenCanvas(size, size)
  const context = canvas.getContext('2d')
  if (context) {
    context.imageSmoothingQuality = 'high'
    context.drawImage(bitmap, (bitmap.width - side) / 2, (bitmap.height - side) / 2, side, side, 0, 0, size, size)
  }
  bitmap.close()
  if (!context) return null
  let blob = await canvas.convertToBlob({ type: 'image/webp', quality: 0.9 })
  // A browser that cannot write WebP answers with a PNG, which may be too large to keep.
  if (blob.size > MAX_AVATAR_IMAGE_BYTES) blob = await canvas.convertToBlob({ type: 'image/jpeg', quality: 0.85 })
  const url = await new Promise<string>((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => resolve(String(reader.result))
    reader.onerror = () => reject(reader.error)
    reader.readAsDataURL(blob)
  })
  return { data: url.slice(url.indexOf(',') + 1), url }
}

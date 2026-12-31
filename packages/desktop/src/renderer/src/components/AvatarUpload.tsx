import { useRef, useState, type DragEvent, type ReactNode } from 'react'
import { cropAvatarImage, type CroppedImage } from '../avatar-image'
import { t } from '../i18n'

// Picks one picture, by the button or dropped on it, cropped as it will be kept.
export function AvatarUpload({ className, disabled, children, onPick, onUnreadable }: {
  className: string; disabled?: boolean; children: ReactNode; onPick: (image: CroppedImage) => void; onUnreadable: () => void
}) {
  const input = useRef<HTMLInputElement>(null)
  const [over, setOver] = useState(false)
  const take = async (file: File | undefined) => {
    if (!file) return
    const image = await cropAvatarImage(file).catch(() => null)
    if (image) onPick(image)
    else onUnreadable()
  }
  const drag = (event: DragEvent) => {
    if (disabled || !event.dataTransfer.types.includes('Files')) return
    event.preventDefault()
    setOver(true)
  }
  return <>
    <button type="button" className={className} disabled={disabled} data-over={over || undefined}
      onClick={() => input.current?.click()} onDragOver={drag} onDragLeave={() => setOver(false)}
      onDrop={(event) => { if (disabled) return; event.preventDefault(); setOver(false); void take(event.dataTransfer.files[0]) }}>
      {children}
    </button>
    <input ref={input} type="file" hidden accept="image/png,image/jpeg,image/webp,image/gif"
      onClick={(event) => event.stopPropagation()}
      onChange={(event) => { const file = event.target.files?.[0]; event.target.value = ''; void take(file) }} />
  </>
}

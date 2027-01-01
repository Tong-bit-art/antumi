import type { ReactNode } from 'react'
import { defaultProjectColor } from '@antumi/protocol'
import './plugin-market.css'

type Props = {
  // A picture, shown in its own colours in place of the icon.
  image?: string | null
  icon: ReactNode
  identity: string
  name: string
  labelId?: string
  meta?: ReactNode
  action?: ReactNode
}

export function MarketCardHead({ image, icon, identity, name, labelId, meta, action }: Props) {
  return <div className="market-card-head">
    <span className="market-logo" aria-hidden="true" data-image={image ? '' : undefined} data-project-color={image ? undefined : defaultProjectColor(identity)}>{image ? <img src={image} alt="" draggable={false} /> : icon}</span>
    <div className="market-card-who">
      <strong className="market-card-title" id={labelId} title={name}>{name}</strong>
      {meta && <div className="market-card-meta">{meta}</div>}
    </div>
    {action}
  </div>
}

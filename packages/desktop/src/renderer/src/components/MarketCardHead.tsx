import type { ReactNode } from 'react'
import { defaultProjectColor } from '@antumi/protocol'
import './plugin-market.css'

type Props = {
  icon: ReactNode
  identity: string
  name: string
  labelId?: string
  meta?: ReactNode
  action?: ReactNode
}

export function MarketCardHead({ icon, identity, name, labelId, meta, action }: Props) {
  return <div className="market-card-head">
    <span className="market-logo" aria-hidden="true" data-project-color={defaultProjectColor(identity)}>{icon}</span>
    <div className="market-card-who">
      <strong className="market-card-title" id={labelId} title={name}>{name}</strong>
      {meta && <div className="market-card-meta">{meta}</div>}
    </div>
    {action}
  </div>
}

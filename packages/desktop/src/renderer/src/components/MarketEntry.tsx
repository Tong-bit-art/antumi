import { useHosts } from '../host-scope'
import { t } from '../i18n'
import { closeMarket, openMarket, useWindow } from '../window-store'
import { BlocksIcon } from './icons'

// The way to the plugin market, at the foot of the sidebar over the settings, whichever form the
// sidebar takes. A second press leaves it, as the status bar's page buttons do. Gone only where
// every host has said it has no market.
export function MarketEntry() {
  const open = useWindow((s) => s.marketOpen)
  const offered = useHosts((s) => s.rpc?.features.some((feature) => feature === 'plugin-market' || feature === 'skills-library' || feature === 'mcp-servers') ?? true).some(({ value }) => value)
  if (!offered && !open) return null
  return (
    <button type="button" className="inbox-entry sidebar-market" aria-current={open} aria-label={t('PluginMarket.market')} title={t('PluginMarket.market')} onClick={() => open ? closeMarket() : openMarket()}>
      <BlocksIcon />
      <span className="sidebar-navigation-label">{t('PluginMarket.market')}</span>
    </button>
  )
}

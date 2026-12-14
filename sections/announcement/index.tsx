import { LandingCountdown } from '@useyampi/store-components/landing-countdown'
import type { CSSProperties } from 'react'
import { Icon, route, storeTerms, type Props } from '../../src/shared'
import Link from '../../src/shims/link'

const COUNTDOWN_LABELS = { days_one: 'd', days_other: 'd', hours: 'h', minutes: 'min', seconds: 's' }

export default function Announcement({ settings, store, model }: Props) {
  if (settings.only_home && model.page !== 'home') return null
  const { pix, installments } = storeTerms(store)
  const terms = [pix > 0 && `${pix}% off no Pix`, installments > 1 && `Até ${installments}x sem juros`].filter(Boolean).join(' · ')
  const text: string = settings.text || terms
  const timer = settings.countdown && settings.ends_at
  if (!text && !timer) return null
  const colors = { '--bar-bg': settings.background ?? undefined, '--bar-fg': settings.color ?? undefined } as CSSProperties

  return (
    <aside className="announcement" style={colors} aria-label="Oferta da loja">
      <div className="announcement-inner wrap">
        {text && (
          <p className="announcement-text">
            <Icon name="bolt" />
            {text}
          </p>
        )}
        {timer && (
          <div className="announcement-timer">
            <LandingCountdown settings={{ mode: 'date', ends_at: settings.ends_at, title: settings.countdown_label || 'Termina em', ended: 'hide' }} labels={COUNTDOWN_LABELS} />
          </div>
        )}
        {settings.link && (
          <Link href={route(settings.link, store)} className="announcement-link">
            {settings.link_label || 'Aproveitar'}
            <Icon name="arrow-right" />
          </Link>
        )}
      </div>
    </aside>
  )
}

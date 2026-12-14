import { LandingCountdown } from '@useyampi/store-components/landing-countdown'
import { Icon, route, type Props } from '../../src/shared'

const SHORT = { days_one: 'dia', days_other: 'dias', hours: 'h', minutes: 'min', seconds: 's' }

export default function FlashBar({ settings, store, model }: Props) {
  if (!settings.title && !settings.text && !settings.ends_at) return null
  const buying = model.page === 'product' || model.page === 'landing'
  const promotion = store.promotions[0]
  const href = settings.cta_link ? route(settings.cta_link, store) : buying ? '#comprar' : promotion ? `/promocoes/${promotion.slug}` : null

  return (
    <aside className="flash" data-scheme={settings.scheme || 'accent'} data-sticky={settings.sticky || undefined} aria-label={settings.title || 'Oferta'}>
      <div className="flash-inner wrap">
        <p className="flash-title">
          <Icon name="bolt" />
          {settings.title && <strong>{settings.title}</strong>}
          {settings.text && <span>{settings.text}</span>}
        </p>
        {settings.ends_at && (
          <div className="flash-timer">
            <LandingCountdown settings={{ mode: 'date', ends_at: settings.ends_at, title: settings.countdown_label || 'Termina em', ended: settings.ended, ended_text: settings.ended_text }} labels={SHORT} />
          </div>
        )}
        {href && settings.cta_label && (
          <a className="flash-cta" href={href}>
            {settings.cta_label}
            <Icon name="arrow-right" />
          </a>
        )}
      </div>
    </aside>
  )
}

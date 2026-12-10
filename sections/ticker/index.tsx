import { route, type Props, type Settings } from '../../src/shared'
import Link from '../../src/shims/link'

export default function Ticker({ settings, store }: Props) {
  const items = (settings.items as Settings[]).filter((item) => item.text)
  if (!items.length) return null
  const moving = settings.motion !== 'none'
  const list = (copy: boolean) => (
    <ul className="ticker-list" aria-hidden={copy || undefined}>
      {[...items, ...items].map((item, index) => (
        <li key={index} aria-hidden={(!copy && index >= items.length) || undefined}>
          {item.link ? (
            <Link href={route(item.link, store)} tabIndex={copy || index >= items.length ? -1 : undefined}>
              {item.text}
            </Link>
          ) : (
            item.text
          )}
        </li>
      ))}
    </ul>
  )

  return (
    <section className="ticker" data-scheme={settings.scheme || 'wine'} data-motion={settings.motion} data-size={settings.size} data-tilt={settings.tilt || undefined} aria-label="Destaques da loja">
      <div className="ticker-track">
        {list(false)}
        {moving && list(true)}
      </div>
    </section>
  )
}

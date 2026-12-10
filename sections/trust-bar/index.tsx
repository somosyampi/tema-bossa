import type { CSSProperties } from 'react'
import { Icon, ownColors, route, type Props, type Settings } from '../../src/shared'
import Link from '../../src/shims/link'

export default function TrustBar({ settings, store }: Props) {
  const items = (settings.items as Settings[]).filter((item) => item.text)
  if (!items.length) return null

  return (
    <section className="trust" data-scheme={settings.scheme || 'surface'} data-align={settings.align} data-lines={settings.lines || undefined} style={ownColors(settings)} aria-label="Vantagens da loja">
      <ul className="wrap" style={{ '--n': items.length === 4 ? 2 : Math.min(items.length, 3) } as CSSProperties}>
        {items.map((item, index) => {
          const content = (
            <>
              <Icon name={item.icon} />
              <span>{item.text}</span>
            </>
          )
          return <li key={index}>{item.link ? <Link href={route(item.link, store)}>{content}</Link> : content}</li>
        })}
      </ul>
    </section>
  )
}

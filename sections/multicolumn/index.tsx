import type { CSSProperties } from 'react'
import { Actions, Block, Icon, Intro, More, route, type Props, type Settings } from '../../src/shared'

export default function Multicolumn({ settings, store }: Props) {
  const items = settings.items as Settings[]
  if (!items.length) return null
  const columns = Math.min(Number(settings.columns) || 3, items.length)

  return (
    <Block settings={settings} name="multicolumn">
      <div className="wrap">
        <Intro settings={settings} center={settings.align === 'center'} />
        <ul className="columns" data-align={settings.align} data-icon={settings.icon_style} data-cards={settings.cards || undefined} style={{ '--cols': columns } as CSSProperties}>
          {items.map((item, index) => (
            <li key={index}>
              {item.icon && item.icon !== 'none' && (
                <span className="column-icon">
                  <Icon name={item.icon} />
                </span>
              )}
              {item.title && <h3>{item.title}</h3>}
              {item.text && <p>{item.text}</p>}
              {item.link_label && <More href={route(item.link, store)} label={item.link_label} />}
            </li>
          ))}
        </ul>
        <Actions settings={settings} store={store} />
      </div>
    </Block>
  )
}

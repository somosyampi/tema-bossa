import { Block, Icon, Intro, type Props, type Settings } from '../../src/shared'

export default function Perks({ settings }: Props) {
  const items = (settings.items as Settings[]).filter((item) => item.title || item.text)
  if (!items.length) return null

  return (
    <Block settings={settings} name="perks">
      <div className="wrap">
        <Intro settings={settings} center />
        <ul className="perks-list" data-style={settings.style} data-count={items.length}>
          {items.map((item, index) => (
            <li key={index}>
              <span className="perk-icon">
                <Icon name={item.icon} />
              </span>
              <p>
                {item.title && <strong>{item.title}</strong>}
                {item.text && <span>{item.text}</span>}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </Block>
  )
}

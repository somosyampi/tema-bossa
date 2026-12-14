import type { Banner } from '@useyampi/store-components/lib/home'
import { Art, Block, exampleBanner, Intro, isFirst, type Props } from '../../src/shared'

export default function Banners({ id, settings, store, model, preview }: Props) {
  const banners: Banner[] = settings.banners.length || !preview ? settings.banners : [exampleBanner(-1), exampleBanner(-2)]
  if (!banners.length) return null
  const mosaic = settings.layout === 'mosaic' && banners.length === 3
  const sizes = banners.length === 1 ? '100vw' : mosaic ? '(min-width: 700px) 66vw, 100vw' : '(min-width: 700px) 50vw, 100vw'

  return (
    <Block settings={settings} name="banners">
      <div className={settings.full_width ? 'banners-wrap' : 'wrap'}>
        <Intro settings={settings} />
        <ul
          className="banners-grid"
          data-count={banners.length}
          data-mosaic={mosaic || undefined}
          data-flip={settings.flip || undefined}
          data-mobile={settings.mobile}
          tabIndex={settings.mobile === 'rail' ? 0 : undefined}
          aria-label={settings.mobile === 'rail' ? 'Banners' : undefined}
        >
          {banners.map((banner, index) => (
            <li key={banner.id}>
              <Art banner={banner} store={store} sizes={sizes} priority={isFirst(model, id) && index === 0} />
            </li>
          ))}
        </ul>
      </div>
    </Block>
  )
}

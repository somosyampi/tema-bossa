import type { Banner } from '@useyampi/store-components/lib/home'
import type { CardProduct } from '@useyampi/store-components/lib/types'
import type { CollectionValue } from '@useyampi/storefront-core/model'
import { Price } from '@useyampi/store-components/price'
import type { CSSProperties } from 'react'
import { Art, Block, Hint, Icon, Intro, Postcard, type Props, type Settings } from '../../src/shared'
import Image from '../../src/shims/image'
import Link from '../../src/shims/link'

type Spot = { product: CardProduct; x: number; y: number }

export default function ShopLook({ id, settings, store, preview }: Props) {
  const banner: Banner | null = settings.banners[0] ?? null
  const pool = (settings.collection as CollectionValue | null)?.products ?? []
  const spots = (settings.spots as Settings[]).map((spot, index) => ({ ...spot, product: spot.product ?? pool[index] ?? null })).filter((spot): spot is Spot => !!spot.product)
  if (!banner && !preview) return null
  const label = settings.link_label || 'Ver a peça'

  return (
    <Block settings={settings} name="shop-look">
      <div className="look wrap" data-flip={settings.flip || undefined} data-ratio={settings.ratio}>
        <div className="look-photo">
          {banner ? <Art banner={banner} store={store} sizes="(min-width: 900px) 50vw, 100vw" link={false} portrait /> : <Postcard tone={2} />}
          {spots.map((spot, index) => {
            const anchor = { '--a': `--look-${id}-${index}`, '--x': `${spot.x ?? 50}%`, '--y': `${spot.y ?? 50}%` } as CSSProperties
            const photo = spot.product.images.data[0]
            return (
              <div key={index} className="look-spot" style={anchor}>
                <button className="look-dot" popoverTarget={`look-${id}-${index}`} aria-label={`Peça ${index + 1}: ${spot.product.name}`}>
                  <span>{index + 1}</span>
                </button>
                <div id={`look-${id}-${index}`} popover="auto" className="look-pop">
                  <Link href={`/produto/${spot.product.slug}`} className="look-pop-link">
                    <span className="look-pop-media">{photo && <Image src={photo.url} alt="" fill sizes="96px" />}</span>
                    <span className="look-pop-info">
                      <span className="look-pop-name">{spot.product.name}</span>
                      <Price prices={spot.product.prices.data} />
                      <span className="more">
                        {label}
                        <Icon name="arrow-right" />
                      </span>
                    </span>
                  </Link>
                </div>
              </div>
            )
          })}
        </div>
        <div className="look-body">
          <Intro settings={settings} />
          {spots.length > 0 ? (
            <ol className="look-items">
              {spots.map((spot, index) => {
                const photo = spot.product.images.data[0]
                return (
                  <li key={index}>
                    <Link href={`/produto/${spot.product.slug}`}>
                      <span className="look-num" aria-hidden="true">
                        {index + 1}
                      </span>
                      <span className="look-thumb">{photo && <Image src={photo.url} alt="" fill sizes="80px" />}</span>
                      <span className="look-info">
                        <span className="look-name">{spot.product.name}</span>
                        <Price prices={spot.product.prices.data} />
                      </span>
                      <Icon name="arrow-right" />
                    </Link>
                  </li>
                )
              })}
            </ol>
          ) : (
            preview && <Hint>Escolha a foto e marque os produtos do look nos pontos.</Hint>
          )}
        </div>
      </div>
    </Block>
  )
}

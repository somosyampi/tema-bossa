import type { Banner } from '@yampi/store-components/lib/home'
import type { CSSProperties } from 'react'
import { Block, exampleBanner, Intro, route, type Props } from '../../src/shared'
import Image from '../../src/shims/image'
import Link from '../../src/shims/link'

export default function Carousel({ settings, store, preview }: Props) {
  const banners: Banner[] = settings.banners.length || !preview ? settings.banners : [1, 2, 3, 4].map((id) => exampleBanner(-id))
  if (!banners.length) return null
  const visible = Number(settings.visible) || 3
  const sizes = `(min-width: 900px) ${Math.round(100 / visible)}vw, 80vw`

  return (
    <Block settings={settings} name="carousel">
      <div className="wrap">
        <Intro settings={settings} />
      </div>
      <div className="rail-frame">
        <ul className="carousel-track rail" tabIndex={0} aria-label={settings.title || 'Imagens'} data-ratio={settings.ratio} style={{ '--visible': visible } as CSSProperties}>
          {banners.map((banner) => {
            const photo = (
              <>
                <span className="carousel-media">
                  <Image src={banner.image_url} alt={settings.captions ? '' : banner.name} fill sizes={sizes} />
                </span>
                {settings.captions && banner.name && <span className="carousel-caption">{banner.name}</span>}
              </>
            )
            return <li key={banner.id}>{banner.link ? <Link href={route(banner.link, store)}>{photo}</Link> : <span>{photo}</span>}</li>
          })}
        </ul>
      </div>
    </Block>
  )
}

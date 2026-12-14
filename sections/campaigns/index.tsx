import type { Banner } from '@useyampi/store-components/lib/home'
import type { CSSProperties } from 'react'
import { Art, Icon, isFirst, Postcard, route, type Props, type Settings } from '../../src/shared'
import Link from '../../src/shims/link'

const SIZES: Record<string, string> = { arch: '(min-width: 900px) 46vw, 100vw', poster: '100vw', card: '(min-width: 900px) 70vw, 100vw' }

export default function Campaigns({ id, settings, store, model }: Props) {
  const slides = (settings.slides as Settings[]).filter((slide) => slide.banner?.length || slide.title || slide.eyebrow || slide.text)
  if (!slides.length) return null
  const style = (model.settings.hero_style as string) || 'arch'
  const priority = isFirst(model, id)
  const category = store.categories[0]
  const promotion = store.promotions[0]
  const main = (slide: Settings) => route(slide.cta_link || (category ? `/${category.slug}` : '/'), store)
  const second = (slide: Settings) => (slide.cta2_link ? route(slide.cta2_link, store) : promotion ? `/promocoes/${promotion.slug}` : null)

  return (
    <section
      className="campaigns"
      data-style={style}
      data-count={slides.length}
      data-height={settings.height}
      data-align={settings.align}
      data-wide={settings.full_width || undefined}
      data-scheme={settings.scheme || 'surface'}
      style={{ '--shade': `${settings.overlay ?? 30}%` } as CSSProperties}
      aria-label="Campanhas"
    >
      <ul className="campaign-track rail" tabIndex={slides.length > 1 ? 0 : undefined} aria-label={slides.length > 1 ? 'Campanhas' : undefined}>
        {slides.map((slide, index) => {
          const banner = (slide.banner as Banner[] | undefined)?.[0]
          const link2 = slide.cta2_label ? second(slide) : null

          return (
            <li key={index} className="campaign" data-art={banner ? undefined : ''}>
              <div className="campaign-media">
                <span className="campaign-frame">
                  {banner ? <Art banner={banner} store={store} sizes={SIZES[style] ?? '100vw'} priority={priority && index === 0} link={false} portrait={style === 'arch'} /> : <Postcard tone={index} />}
                </span>
                {slide.sticker && (
                  <span className="campaign-sticker" aria-hidden="true">
                    <span>{slide.sticker}</span>
                  </span>
                )}
              </div>
              <div className="campaign-text">
                {slide.eyebrow && <p className="eyebrow">{slide.eyebrow}</p>}
                {slide.title && <h2>{slide.title}</h2>}
                {slide.text && <p className="lede">{slide.text}</p>}
                {slide.sticker && <p className="sr-only">{slide.sticker}</p>}
                {(slide.cta_label || link2) && (
                  <div className="actions">
                    {slide.cta_label && (
                      <Link href={main(slide)} className="button">
                        {slide.cta_label}
                        <Icon name="arrow-right" />
                      </Link>
                    )}
                    {link2 && (
                      <Link href={link2} className="button button-secondary">
                        {slide.cta2_label}
                      </Link>
                    )}
                  </div>
                )}
              </div>
            </li>
          )
        })}
      </ul>
    </section>
  )
}

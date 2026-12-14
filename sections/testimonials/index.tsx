import { Rating } from '@useyampi/store-components/rating'
import type { ImageValue, ReviewValue } from '@useyampi/storefront-core/model'
import type { CSSProperties } from 'react'
import { Block, Initial, Intro, type Props, type Settings } from '../../src/shared'
import Image from '../../src/shims/image'
import Link from '../../src/shims/link'

type Quote = { rating: number; message: string; name: string; detail: string | null; photo: ImageValue | null; product: { name: string; slug: string } | null }

const EXAMPLES: Quote[] = ['Ana', 'Bia', 'Carla'].map((name) => ({ rating: 5, message: 'O depoimento de quem comprou aparece aqui, com a foto e a nota que deu à loja.', name, detail: 'Cidade', photo: null, product: null }))

export default function Testimonials({ settings, preview }: Props) {
  const written = (settings.items as Settings[])
    .filter((item) => item.quote)
    .map((item): Quote => ({ rating: Number(item.rating) || 0, message: item.quote, name: item.name || '', detail: item.detail, photo: item.photo, product: null }))
  const reviews = (settings.reviews as ReviewValue[]).map((review): Quote => ({ rating: review.rating, message: review.message, name: review.name, detail: null, photo: null, product: review.product }))
  const quotes = [...reviews, ...written]
  const shown = quotes.length || !preview ? quotes : EXAMPLES
  if (!shown.length) return null
  const rail = settings.layout === 'rail'

  return (
    <Block settings={settings} name="testimonials">
      <div className="wrap">
        <Intro settings={settings} center={settings.align === 'center'} />
        <div className="rail-frame">
          <ul
            className={rail ? 'quotes rail' : 'quotes'}
            data-layout={settings.layout}
            data-style={settings.style}
            style={{ '--cols': Math.min(Number(settings.columns) || 3, shown.length) } as CSSProperties}
            tabIndex={rail ? 0 : undefined}
            aria-label={rail ? 'Depoimentos' : undefined}
          >
            {shown.map((quote, index) => (
              <li key={index} className="quote">
                <div className="quote-body">
                  {settings.stars !== false && quote.rating > 0 && <Rating value={quote.rating} />}
                  <blockquote>{quote.message}</blockquote>
                </div>
                <p className="quote-by">
                  <span className="quote-face">{quote.photo ? <Image src={quote.photo.url} alt="" fill sizes="56px" /> : <Initial name={quote.name || '?'} tone={index} />}</span>
                  <span className="quote-who">
                    <strong>{quote.name}</strong>
                    {quote.detail && <span>{quote.detail}</span>}
                    {quote.product && <Link href={`/produto/${quote.product.slug}`}>{quote.product.name}</Link>}
                  </span>
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Block>
  )
}

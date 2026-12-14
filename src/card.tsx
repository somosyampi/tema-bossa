import { Flags } from '@useyampi/store-components/flags'
import { quickBuySku } from '@useyampi/store-components/lib/cart'
import type { CardProduct } from '@useyampi/store-components/lib/types'
import { Price } from '@useyampi/store-components/price'
import { QuickBuy } from '@useyampi/store-components/quick-buy'
import { Rating } from '@useyampi/store-components/rating'
import type { Model } from '@useyampi/storefront-core/model'
import type { CSSProperties } from 'react'
import { EXAMPLE_IMAGE, Icon, payment, type Settings } from './shared'
import Image from './shims/image'
import Link from './shims/link'

const LABELS = { add: 'Adicionar {name} à sacola' }

export const cardSizes = (columns = 4, mobile = 2) => `(min-width: 1000px) ${Math.round(100 / columns)}vw, (min-width: 700px) 34vw, ${Math.round(100 / mobile)}vw`

type CardProps = { product: CardProduct; global: Settings; sizes: string; eager?: boolean; rank?: number }

export function Card({ product, global, sizes, eager = false, rank }: CardProps) {
  const prices = product.prices.data
  const [photo, back] = product.images.data
  const buying = global.quick_buy !== false && product.blocked_sale !== true
  const quick = buying ? quickBuySku(product) : null
  const off = prices.has_promotion && prices.percent_discount >= 1 ? Math.round(prices.percent_discount) : 0
  const paid = global.card_payment !== false ? payment(prices) : null
  const href = `/produto/${product.slug}`

  return (
    <li className="card" data-sold={product.blocked_sale || undefined}>
      <Link href={href} className="card-link">
        <span className="card-media">
          {photo && <Image src={photo.url} alt="" fill sizes={sizes} loading={eager ? 'eager' : 'lazy'} fetchPriority={eager ? 'high' : undefined} />}
          {/* Fica com display: none até o hover: com loading="lazy", o navegador só a pede quando aparece. */}
          {back && global.card_hover !== false && <Image className="card-back" src={back.url} alt="" fill sizes={sizes} loading="lazy" />}
          {rank !== undefined && (
            <span className="card-rank" aria-hidden="true">
              {rank}
            </span>
          )}
          {off > 0 && (
            <span className="card-sticker">
              <span>−{off}%</span>
            </span>
          )}
          <span className="card-badges">
            <Flags flags={product.flags?.data} />
          </span>
          {product.blocked_sale && <span className="card-soldout">Esgotado</span>}
        </span>
        <span className="card-name">
          {rank !== undefined && <span className="sr-only">{rank}º lugar: </span>}
          {product.name}
        </span>
        {product.total_approved_reviews ? <Rating value={product.rating} count={product.total_approved_reviews} /> : null}
      </Link>
      <div className="card-price">
        <Price prices={prices} />
        {off > 0 && <span className="card-off">−{off}%</span>}
      </div>
      {paid && (
        <p className="card-pay">
          {'pix' in paid ? (
            <>
              <strong>{paid.pix}</strong> no Pix
            </>
          ) : (
            paid.installments
          )}
        </p>
      )}
      {quick ? (
        <QuickBuy skuId={quick} name={product.name} labels={LABELS} />
      ) : (
        // O card inteiro já é o link: este repete o destino para o mouse, fora do teclado e do leitor de tela.
        buying && (
          <Link href={href} className="card-choose" tabIndex={-1} aria-hidden="true">
            <Icon name="bag" />
            <span>Comprar</span>
          </Link>
        )
      )}
    </li>
  )
}

type GridProps = { products: CardProduct[]; model: Model; layout?: string; columns?: number; mobile?: number; eager?: number; ranked?: boolean; label?: string }

export function Products({ products, model, layout = 'grid', columns = 4, mobile = 2, eager = 0, ranked = false, label }: GridProps) {
  const sizes = cardSizes(columns, mobile)
  const rail = layout === 'rail'
  const List = ranked ? 'ol' : 'ul'
  const list = (
    <List
      className={rail ? 'products rail' : 'products'}
      data-layout={layout}
      data-card={model.settings.card_style || 'sticker'}
      style={{ '--cols': columns, '--cols-t': Math.min(columns, 3), '--cols-m': mobile } as CSSProperties}
      tabIndex={rail ? 0 : undefined}
      aria-label={rail ? label || 'Produtos' : label}
    >
      {products.map((product, index) => (
        <Card key={product.id} product={product} global={model.settings} sizes={sizes} eager={index < eager} rank={ranked ? index + 1 : undefined} />
      ))}
    </List>
  )

  return rail ? <div className="rail-frame">{list}</div> : list
}

export function ExampleProducts({ count = 4, columns = 4, card = 'sticker' }: { count?: number; columns?: number; card?: string }) {
  return (
    <ul className="products" data-layout="grid" data-card={card} style={{ '--cols': columns, '--cols-t': Math.min(columns, 3), '--cols-m': 2 } as CSSProperties}>
      {Array.from({ length: count }, (_, index) => (
        <li key={index} className="card">
          <span className="card-media">
            <img className="example" src={EXAMPLE_IMAGE} alt="" />
          </span>
          <span className="card-name">Nome do produto</span>
          <div className="card-price">
            <p className="price">
              <span>R$ 0,00</span>
            </p>
          </div>
        </li>
      ))}
    </ul>
  )
}

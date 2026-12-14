import { Price } from '@useyampi/store-components/price'
import { payment, type Props } from '../../src/shared'
import Image from '../../src/shims/image'

export default function StickyBuy({ settings, model }: Props) {
  if (model.page !== 'product' && model.page !== 'landing') return null
  const { product } = model
  const photo = product.images[0]
  const paid = payment(product.prices)

  return (
    <aside className="sticky-buy" data-position={settings.position} aria-label="Comprar">
      <div className="sticky-buy-inner wrap">
        {settings.show_image !== false && photo && (
          <span className="sticky-buy-media">
            <Image src={photo.url} alt="" fill sizes="56px" />
          </span>
        )}
        <p className="sticky-buy-info">
          <span className="sticky-buy-name">{product.name}</span>
          {settings.show_price !== false && (
            <span className="sticky-buy-price">
              <Price prices={product.prices} />
              {paid && 'pix' in paid && <span className="note">{paid.pix} no Pix</span>}
            </span>
          )}
        </p>
        <a className="button sticky-buy-button" href="#comprar">
          {settings.label || 'Comprar'}
        </a>
      </div>
    </aside>
  )
}

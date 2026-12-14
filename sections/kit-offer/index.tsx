import { LandingOffer } from '@useyampi/store-components/landing-offer'
import { Icon, Saving, type Props } from '../../src/shared'
import { LABELS, PHOTO_SIZES, THUMB } from '../product-main'

export default function KitOffer({ settings, store, model }: Props) {
  if (model.page !== 'landing') return null
  const { name, images, prices, installments, variations, skus, flags, tiers, spend, kits, rated } = model.product
  const offer = (model.settings.lp_offer as string) || 'split'
  const trust = String(model.settings.lp_trust ?? '')
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean)

  return (
    <div className="product-page lp-offer wrap" data-layout="carousel" data-offer={offer} data-thumbs={offer === 'split' ? 'side' : 'bottom'}>
      <LandingOffer
        settings={settings}
        product={{ name, images, prices, installments, variations, skus, flags, tiers, spend, kits, rated: rated && { ratings: rated.ratings } }}
        checkout={store.checkout}
        cashbacks={store.cashbacks}
        sizes={offer === 'stacked' ? '(min-width: 900px) 60vw, 100vw' : PHOTO_SIZES}
        thumb={THUMB}
        labels={{ ...LABELS, addKit: 'Adicionar o kit à sacola' }}
      >
        <Saving product={model.product} />
        {trust.length > 0 && (
          <ul className="product-trust">
            {trust.map((line) => (
              <li key={line}>
                <Icon name="check" />
                {line}
              </li>
            ))}
          </ul>
        )}
      </LandingOffer>
    </div>
  )
}

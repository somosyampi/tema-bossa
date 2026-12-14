import type { CardProduct } from '@useyampi/store-components/lib/types'
import type { CollectionValue } from '@useyampi/storefront-core/model'
import { Price } from '@useyampi/store-components/price'
import { Block, Hint, Icon, Intro, type Props } from '../../src/shared'
import Image from '../../src/shims/image'
import Link from '../../src/shims/link'

export default function CompleteLook({ settings, model, preview }: Props) {
  if (model.page !== 'product') return null
  const chosen = settings.products as CardProduct[]
  const products = chosen.length ? chosen : ((settings.collection as CollectionValue | null)?.products ?? []).filter((product) => model.page !== 'product' || product.id !== model.product.id)
  if (!products.length) return preview && <Hint>Escolha as peças que combinam com os produtos, como acessórios e básicos.</Hint>
  const current = model.product

  return (
    <Block settings={settings} name="complete">
      <div className="wrap">
        <Intro settings={settings} />
        <ul className="pieces">
          {settings.show_current !== false && (
            <li className="piece piece-current">
              <span className="piece-media">{current.images[0] && <Image src={current.images[0].url} alt="" fill sizes="(min-width: 900px) 16vw, 40vw" />}</span>
              <span className="piece-name">{current.name}</span>
              <span className="piece-tag">Esta peça</span>
            </li>
          )}
          {products.map((product) => (
            <li key={product.id} className="piece">
              <Link href={`/produto/${product.slug}`}>
                <span className="piece-media">{product.images.data[0] && <Image src={product.images.data[0].url} alt="" fill sizes="(min-width: 900px) 16vw, 40vw" />}</span>
                <span className="piece-name">{product.name}</span>
                <Price prices={product.prices.data} />
                <span className="piece-go">
                  Ver peça
                  <Icon name="arrow-right" />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </Block>
  )
}

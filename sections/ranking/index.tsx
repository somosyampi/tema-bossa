import type { CollectionValue } from '@useyampi/storefront-core/model'
import { ExampleProducts, Products } from '../../src/card'
import { Block, Hint, Intro, More, type Props } from '../../src/shared'

export default function Ranking({ settings, model, preview }: Props) {
  const collection = settings.collection as CollectionValue | null
  const products = collection?.products.slice(0, 10) ?? []
  const columns = Number(settings.columns) || 4

  if (!products.length)
    return (
      preview && (
        <Block settings={settings} name="ranking">
          <div className="wrap">
            <Intro settings={settings} />
            <ExampleProducts columns={columns} count={columns} card={model.settings.card_style} />
            <Hint>Escolha a coleção com os mais vendidos: os produtos entram numerados, na ordem dela.</Hint>
          </div>
        </Block>
      )
    )

  return (
    <Block settings={settings} name="ranking">
      <div className="wrap">
        <Intro settings={settings} link={collection && settings.link_label && <More href={`/colecao/${collection.slug}`} label={settings.link_label} />} />
        <Products products={products} model={model} layout={settings.layout} columns={columns} mobile={2} ranked label={settings.title || 'Ranking'} />
      </div>
    </Block>
  )
}

import type { Banner } from '@yampi/store-components/lib/home'
import type { CollectionValue } from '@yampi/storefront-core/model'
import { ExampleProducts, Products } from '../../src/card'
import { Art, Block, exampleBanner, Hint, More, type Props } from '../../src/shared'

export default function FeaturedCollection({ settings, store, model, preview }: Props) {
  const collection = settings.collection as CollectionValue | null
  const banner: Banner | null = settings.banners[0] ?? (preview ? exampleBanner(-1) : null)
  const products = collection?.products ?? []
  if (!products.length && !preview) return null
  const title = settings.title || collection?.name

  return (
    <Block settings={settings} name="feature">
      <div className="feature-grid wrap" data-flip={settings.flip || undefined} data-media={banner ? undefined : 'none'}>
        {banner && (
          <div className="feature-media">
            <Art banner={banner} store={store} sizes="(min-width: 900px) 45vw, 100vw" portrait />
          </div>
        )}
        <div className="feature-body">
          <header className="intro">
            <div className="intro-text">
              {settings.eyebrow && <p className="eyebrow">{settings.eyebrow}</p>}
              {title && <h2>{title}</h2>}
              {settings.text && <p className="lede">{settings.text}</p>}
            </div>
          </header>
          {products.length ? <Products products={products} model={model} columns={2} mobile={2} /> : <ExampleProducts count={4} columns={2} />}
          {collection && settings.link_label && <More href={`/colecao/${collection.slug}`} label={settings.link_label} />}
          {!products.length && <Hint>Escolha uma coleção e um banner para esta seção.</Hint>}
        </div>
      </div>
    </Block>
  )
}

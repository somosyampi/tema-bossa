import { Products } from '../../src/card'
import { Block, Hint, Intro, type Props } from '../../src/shared'

export default function ProductRelated({ settings, model, preview }: Props) {
  if (model.page !== 'product') return null
  const products = model.product.similars.slice(0, Number(settings.limit) || 8)
  if (!products.length) return preview && <Hint>Este produto não tem produtos relacionados. A seção aparece nos que têm.</Hint>

  return (
    <Block settings={settings} name="shelf">
      <div className="wrap">
        <Intro settings={settings} />
        <Products products={products} model={model} layout={settings.layout} columns={Number(settings.columns) || 4} mobile={2} />
      </div>
    </Block>
  )
}

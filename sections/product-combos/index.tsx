import { Combos } from '@useyampi/store-components/combos'
import { Hint, type Props } from '../../src/shared'

export default function ProductCombos({ settings, model, preview }: Props) {
  if (model.page !== 'product') return null
  if (!model.product.combos.length) return preview && <Hint>Este produto não tem compre junto. A seção aparece nos produtos que têm.</Hint>

  return (
    <div className="block wrap" data-pad="m" data-combos={settings.style}>
      <Combos combos={model.product.combos} labels={settings.title ? { title: settings.title } : undefined} />
    </div>
  )
}

import type { Model, Store } from '@useyampi/storefront-core/model'
import { Block, Hint, Intro, storeTerms, type Props, type Settings } from '../../src/shared'

type Proof = { number: string; label: string }

function real(store: Store, model: Model): Proof[] {
  const list: Proof[] = []
  if (model.page === 'product' || model.page === 'landing') {
    const ratings = model.product.rated?.ratings
    const average = Number(ratings?.average_rating)
    if (ratings?.total && average > 0)
      list.push({ number: average.toLocaleString('pt-BR', { minimumFractionDigits: 1, maximumFractionDigits: 1 }), label: `de nota em ${ratings.total} ${ratings.total === 1 ? 'avaliação' : 'avaliações'}` })
  }
  const { pix, installments } = storeTerms(store)
  if (installments > 1) list.push({ number: `${installments}x`, label: 'sem juros no cartão' })
  if (pix > 0) list.push({ number: `${pix}%`, label: 'de desconto no Pix' })
  return list
}

export default function ProofNumbers({ settings, store, model, preview }: Props) {
  const own = (settings.items as Settings[]).filter((item) => item.number).map((item) => ({ number: item.number as string, label: (item.label as string) || '' }))
  const items = [...(settings.auto !== false ? real(store, model) : []), ...own].slice(0, 5)
  if (!items.length) return preview && <Hint>Escreva os seus números, como clientes atendidas ou peças vendidas, ou ligue os números da loja.</Hint>

  return (
    <Block settings={settings} name="proof">
      <div className="wrap">
        <Intro settings={settings} center />
        <ul className="proof-list" data-style={settings.style} data-count={items.length}>
          {items.map((item, index) => (
            <li key={index}>
              <strong>{item.number}</strong>
              <span>{item.label}</span>
            </li>
          ))}
        </ul>
      </div>
    </Block>
  )
}

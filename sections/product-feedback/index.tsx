import { Questions } from '@useyampi/store-components/questions'
import { Reviews } from '@useyampi/store-components/reviews'
import { Hint, type Props } from '../../src/shared'

export default function ProductFeedback({ settings, model, preview }: Props) {
  if (model.page !== 'product') return null
  const { rated, questions, totals } = model.product
  const reviews = rated && rated.ratings.total > 0 && <Reviews {...rated} visible={settings.visible ?? 4} />
  const asked = questions.length > 0 && <Questions questions={questions} />
  if (!reviews && !asked) return preview && <Hint>Este produto ainda não tem avaliações nem dúvidas. A seção aparece quando ele tiver.</Hint>

  return (
    <div className="block feedback wrap" data-pad="m">
      {reviews && asked ? (
        <div className="tabs">
          <input type="radio" name="feedback" id="aba-avaliacoes" className="tab-reviews" defaultChecked />
          <label htmlFor="aba-avaliacoes">
            Avaliações <span>{totals[0]}</span>
          </label>
          <input type="radio" name="feedback" id="aba-duvidas" className="tab-questions" />
          <label htmlFor="aba-duvidas">
            Dúvidas <span>{totals[1]}</span>
          </label>
          {reviews}
          {asked}
        </div>
      ) : (
        reviews || asked
      )}
    </div>
  )
}

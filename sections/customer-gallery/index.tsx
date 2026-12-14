import { Rating } from '@useyampi/store-components/rating'
import { Block, Hint, Initial, Intro, type Props, type Settings } from '../../src/shared'
import Image from '../../src/shims/image'

type Tile = { photo: string | null; own: boolean; name: string; detail?: string; text?: string; rating?: number }

export default function CustomerGallery({ settings, model, preview }: Props) {
  const reviews =
    settings.reviews !== false && (model.page === 'product' || model.page === 'landing')
      ? (model.product.rated?.reviews ?? []).filter((review) => review.photos?.data.length).map((review): Tile => ({ photo: review.photos!.data[0].url, own: false, name: review.name, text: review.message, rating: review.rating }))
      : []
  const own = (settings.items as Settings[])
    .filter((item) => item.image || item.text)
    .map((item): Tile => ({ photo: item.image?.url ?? null, own: true, name: item.name || '', detail: item.detail, text: item.text }))
  const tiles = [...reviews, ...own]
  if (!tiles.length) return preview && <Hint>Coloque fotos e depoimentos de clientes ou, na página do produto, deixe entrar as avaliações com foto.</Hint>

  return (
    <Block settings={settings} name="clients">
      <div className="wrap">
        <Intro settings={settings} />
        <ul className={settings.layout === 'rail' ? 'gallery-wall rail' : 'gallery-wall'} data-layout={settings.layout} tabIndex={settings.layout === 'rail' ? 0 : undefined} aria-label={settings.title || 'Clientes'}>
          {tiles.map((tile, index) => (
            <li key={index} className="gallery-tile" data-photo={tile.photo ? '' : undefined}>
              {tile.photo ? (
                <span className="gallery-media">
                  {/* <img> simples nas fotos das avaliações: elas ficam num host que o redimensionador pode não aceitar. */}
                  {tile.own ? <Image src={tile.photo} alt={tile.name ? `Foto de ${tile.name}` : ''} fill sizes="(min-width: 900px) 25vw, 50vw" /> : <img src={tile.photo} alt={`Foto enviada por ${tile.name}`} loading="lazy" />}
                </span>
              ) : (
                <Initial name={tile.name || '?'} tone={index} />
              )}
              <span className="gallery-text">
                {tile.rating ? <Rating value={tile.rating} /> : null}
                {tile.text && <span className="gallery-quote">{tile.text}</span>}
                {(tile.name || tile.detail) && (
                  <span className="gallery-by">
                    <strong>{tile.name}</strong>
                    {tile.detail && <span>{tile.detail}</span>}
                  </span>
                )}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </Block>
  )
}

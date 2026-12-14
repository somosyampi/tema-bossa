import { Accordion } from '@useyampi/store-components/accordion'
import { Crumbs } from '@useyampi/store-components/crumbs'
import { JsonLd } from '@useyampi/store-components/json-ld'
import { KitOffer } from '@useyampi/store-components/kit'
import { plain } from '@useyampi/store-components/lib/format'
import { productSchema } from '@useyampi/store-components/lib/schema'
import { ProductView } from '@useyampi/store-components/product-view'
import { Prose } from '@useyampi/store-components/prose'
import { Specs } from '@useyampi/store-components/specs'
import { SpendTiers } from '@useyampi/store-components/spend-tiers'
import { Video } from '@useyampi/store-components/video'
import type { ProductPage } from '@useyampi/storefront-core/model'
import { Fragment, type ReactNode } from 'react'
import { Icon, Rich, Saving, SizeTable, type Props, type Settings } from '../../src/shared'
import Image from '../../src/shims/image'

export const PHOTO_SIZES = '(min-width: 900px) 50vw, 100vw'
export const THUMB = { width: 72, height: 96 }
const MOSAIC = '(min-width: 900px) 30vw, 100vw'
const MOSAIC_WIDE = '(min-width: 900px) 58vw, 100vw'
const STAGE = '(min-width: 900px) 40vw, 100vw'

export const LABELS = {
  choose: 'Escolha: {name}',
  installments: 'ou {text}',
  lowStock_one: 'Última unidade neste tamanho!',
  lowStock_other: 'Últimas {count} unidades neste tamanho',
  groups: 'Outras cores e modelos',
  allInstallments: 'Ver todas as parcelas',
  unavailable: 'Esgotado',
}

const cashbackText = (text: string) => text.replaceAll('{percentual}', '{percent}%').replaceAll('{valor}', '{value}').replaceAll('{minimo}', '{min}')

const SIZE = /tamanh|numera|^tam\b|size|medida/i

function Photos({ product, layout }: { product: ProductPage; layout: string }) {
  const total = product.images.length
  const wide = layout === 'mosaic' && (total <= 2 || total % 2 === 1)

  return (
    <ul className="photos rail" data-layout={layout} data-count={total} data-odd={wide && total > 2 ? true : undefined} tabIndex={0} aria-label={`Fotos de ${product.name}`}>
      {product.images.map((image, index) => {
        const sizes = layout === 'stage' ? STAGE : wide && (index === 0 || total <= 2) ? MOSAIC_WIDE : MOSAIC
        return (
          <li key={image.url}>
            <button className="photo" popoverTarget={`foto-${index + 1}`} aria-label={`Ampliar a foto ${index + 1} de ${total}`}>
              <Image src={image.url} alt={index ? '' : product.name} fill sizes={sizes} loading={index ? 'lazy' : 'eager'} fetchPriority={index ? undefined : 'high'} />
            </button>
            {total > 1 && (
              <span className="photo-count" aria-hidden="true">
                {index + 1}/{total}
              </span>
            )}
            <div id={`foto-${index + 1}`} popover="auto" className="photo-zoom" aria-label={`Foto ${index + 1} de ${product.name}`}>
              <Image src={image.url} alt={product.name} fill sizes="100vw" loading="lazy" />
              <button className="icon-button photo-close" popoverTarget={`foto-${index + 1}`} popoverTargetAction="hide" aria-label="Fechar a foto">
                <Icon name="close" />
              </button>
            </div>
          </li>
        )
      })}
    </ul>
  )
}

function SizeGuide({ settings }: { settings: Settings }) {
  return (
    <div className="size-guide">
      <button className="size-guide-toggle" popoverTarget="guia-de-medidas">
        <Icon name="ruler" />
        {settings.size_label || 'Guia de medidas'}
      </button>
      <div id="guia-de-medidas" popover="auto" className="size-guide-panel" role="dialog" aria-labelledby="guia-de-medidas-titulo">
        <div className="size-guide-head">
          <h2 id="guia-de-medidas-titulo">{settings.size_title || 'Guia de medidas'}</h2>
          <button className="icon-button" popoverTarget="guia-de-medidas" popoverTargetAction="hide" aria-label="Fechar o guia de medidas">
            <Icon name="close" />
          </button>
        </div>
        <SizeTable columns={settings.size_columns} rows={settings.size_rows} note={settings.size_note} />
      </div>
    </div>
  )
}

export default function ProductMain({ settings, store, model }: Props) {
  if (model.page !== 'product') return null
  const { product, siteUrl } = model
  const trust = (settings.trust as Settings[]).filter((item) => item.text)
  const layout = (model.settings.product_layout as string) || 'mosaic'
  const own = layout !== 'carousel' && product.images.length > 0
  const minimal = settings.info_layout !== 'standard'
  const total = product.images.length
  // Com as fotos do tema, a foto da ProductView fica escondida: com o mesmo `sizes`, o navegador baixa uma só vez a primeira foto.
  const sizes = !own ? PHOTO_SIZES : layout === 'stage' ? STAGE : total <= 2 || total % 2 === 1 ? MOSAIC_WIDE : MOSAIC
  const sizeGuide = settings.size_guide !== false && product.variations.some((variation) => SIZE.test(variation.name))
  const details = [
    product.description && { id: 'descricao', title: 'Descrição', open: settings.description_open, body: <Prose html={product.description} /> },
    settings.show_specifications && product.specifications && { id: 'detalhes', title: 'Detalhes e medidas', open: false, body: <Specs html={product.specifications} /> },
    settings.show_shipping && {
      id: 'entrega',
      title: settings.shipping_title || 'Entrega e trocas',
      open: false,
      body: (
        <div className="prose">
          <Rich value={settings.shipping_text} />
          {store.pages.length > 0 && (
            <ul>
              {store.pages.map((page) => (
                <li key={page.slug}>
                  <a href={`/atendimento/${page.slug}`}>{page.name}</a>
                </li>
              ))}
            </ul>
          )}
        </div>
      ),
    },
  ].filter(Boolean) as { id: string; title: string; open: boolean; body: ReactNode }[]

  return (
    <div
      className="product-page wrap"
      id="comprar"
      data-layout={layout}
      data-side={model.settings.product_side || 'right'}
      data-thumbs={model.settings.product_thumbs || 'side'}
      data-fit={settings.image_fit}
      data-tiers={settings.tiers_style}
      data-kits={settings.kits_style}
    >
      <JsonLd
        data={productSchema({
          id: product.id,
          name: product.name,
          url: `${siteUrl}/${product.slug}/p`,
          images: product.images,
          description: plain(product.description ?? '').slice(0, 5000) || undefined,
          brand: product.brand,
          category: product.trail.map((category) => category.name).join(' > ') || undefined,
          variations: product.variations,
          skus: product.skus,
          prices: product.prices,
          ratings: product.rated?.ratings,
          reviews: product.rated?.reviews,
        })}
      />
      {settings.show_breadcrumbs && <Crumbs trail={product.trail} current={product.name} siteUrl={siteUrl} />}

      {/* ponytail: as fotos do tema são as do produto, não as da variação escolhida; para trocá-las, elas teriam de ir para a ProductView. */}
      {own && <Photos product={product} layout={layout} />}

      <ProductView
        name={product.name}
        brand={settings.show_brand ? product.brand : undefined}
        images={product.images}
        prices={settings.show_installments ? product.prices : { ...product.prices, installments: undefined }}
        variations={product.variations}
        skus={product.skus}
        tiers={settings.show_tiers ? product.tiers : []}
        flags={product.flags}
        ratings={settings.show_ratings ? product.rated?.ratings : undefined}
        warranty={settings.show_warranty ? product.warranty : undefined}
        installments={settings.show_installments ? product.installments : undefined}
        cashbacks={settings.show_cashback ? store.cashbacks : []}
        cashbackFormat={settings.cashback_format}
        cashbackThreshold={settings.cashback_threshold}
        cashbackFrom={settings.cashback_from}
        lowStock={settings.low_stock}
        groups={product.groups}
        sizes={sizes}
        thumb={THUMB}
        labels={{
          ...LABELS,
          add: settings.add_label || 'Adicionar à sacola',
          ...(settings.tiers_title && { tiers: settings.tiers_title }),
          ...(settings.cashback_text && { cashback: cashbackText(settings.cashback_text) }),
          ...(settings.cashback_from_text && { cashbackFrom: cashbackText(settings.cashback_from_text) }),
        }}
      >
        {settings.show_saving !== false && <Saving product={product} />}
        {sizeGuide && <SizeGuide settings={settings} />}
        {trust.length > 0 && (
          <ul className="product-trust" data-count={trust.length}>
            {trust.map((item, index) => (
              <li key={index}>
                <Icon name={item.icon} />
                {item.text}
              </li>
            ))}
          </ul>
        )}
        {settings.show_spend && product.spend && <SpendTiers tiers={product.spend} labels={{ ...(settings.spend_title && { title: settings.spend_title }), note: settings.spend_note }} />}
        {settings.show_kits && product.kits.map((kit) => <KitOffer key={kit.id} kit={kit} labels={{ add: 'Adicionar o look à sacola', ...(settings.kits_title && { eyebrow: settings.kits_title }) }} />)}
        {settings.show_video && product.video && <Video url={product.video} title={`Vídeo de ${product.name}`} sizes={PHOTO_SIZES} />}
        {details.length > 0 &&
          (minimal ? (
            <div className="product-details" data-style="minimal">
              {details.map((detail) => (
                <Accordion key={detail.id} title={detail.title}>
                  {detail.body}
                </Accordion>
              ))}
            </div>
          ) : model.settings.product_info === 'tabs' ? (
            <div className="info-tabs">
              {details.map((detail, index) => (
                <Fragment key={detail.id}>
                  <input type="radio" name="informacoes" id={`info-${detail.id}`} defaultChecked={index === 0} />
                  <label htmlFor={`info-${detail.id}`}>{detail.title}</label>
                </Fragment>
              ))}
              {details.map((detail) => (
                <section key={detail.id}>
                  <h2>{detail.title}</h2>
                  {detail.body}
                </section>
              ))}
            </div>
          ) : (
            <div className="product-details">
              {details.map((detail) => (
                <Accordion key={detail.id} title={detail.title} open={detail.open}>
                  {detail.body}
                </Accordion>
              ))}
            </div>
          ))}
      </ProductView>
    </div>
  )
}

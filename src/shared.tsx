import { brl } from '@useyampi/store-components/lib/format'
import type { Banner } from '@useyampi/store-components/lib/home'
import type { RichText as RichValue } from '@useyampi/store-components/lib/rich-text'
import { toRoute } from '@useyampi/store-components/lib/routes'
import type { Prices } from '@useyampi/store-components/lib/types'
import { Prose } from '@useyampi/store-components/prose'
import { RichText } from '@useyampi/store-components/rich-text'
import type { Model, ProductPage, Store } from '@useyampi/storefront-core/model'
import type { SectionProps } from '@useyampi/storefront-core/sections'
import type { CSSProperties, ReactNode } from 'react'
import { ICONS } from './icons'
import { getImageProps } from './shims/image'
import Link from './shims/link'

export type Settings = Record<string, any>
export type Props = SectionProps<Settings>

export const EXAMPLE_IMAGE = '/_yampi/tema/placeholder.svg'
export const exampleBanner = (id: number): Banner => ({ id, name: '', link: null, image_url: EXAMPLE_IMAGE, mobile_image_url: null, dimensions: null })

// A primeira seção da página é a que costuma ter o maior elemento da tela (LCP): só ela carrega a imagem sem esperar.
export const isFirst = (model: Model, id: string) => model.sections[0]?.id === id

export const route = (link: string | null | undefined, store: Store) => toRoute(link || '/', store.base_url)

export function Hint({ children }: { children: ReactNode }) {
  return <p className="hint">{children}</p>
}

export function Icon({ name, className = 'icon' }: { name: string; className?: string }) {
  const d = ICONS[name]
  if (!d) return null

  return (
    <svg className={className} viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={d} />
    </svg>
  )
}

export function Rich({ value }: { value: string | RichValue | null }) {
  if (!value?.length) return null
  return typeof value === 'string' ? <Prose html={value} /> : <RichText value={value} />
}

export const ownColors = (settings: Settings) => ({ '--bg': settings.background ?? undefined, '--fg': settings.color ?? undefined }) as CSSProperties

export function Block({ settings, name, children, label }: { settings: Settings; name: string; children: ReactNode; label?: string }) {
  return (
    <section className={`block ${name}`} data-scheme={settings.scheme || 'bg'} data-pad={settings.padding || 'm'} style={ownColors(settings)} aria-label={label}>
      {children}
    </section>
  )
}

export function Intro({ settings, link, center }: { settings: Settings; link?: ReactNode; center?: boolean }) {
  const { eyebrow, title, text } = settings
  if (!eyebrow && !title && !text && !link) return null

  return (
    <header className="intro" data-align={center || settings.align === 'center' ? 'center' : undefined}>
      <div className="intro-text">
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        {title && <h2>{title}</h2>}
        {typeof text === 'string' ? text && <p className="lede">{text}</p> : <Rich value={text} />}
      </div>
      {link}
    </header>
  )
}

export function More({ href, label }: { href: string; label: string }) {
  return (
    <Link href={href} className="more">
      {label}
      <Icon name="arrow-right" />
    </Link>
  )
}

export function Actions({ settings, store }: { settings: Settings; store: Store }) {
  const buttons = [
    { label: settings.cta_label, link: settings.cta_link, className: 'button' },
    { label: settings.cta2_label, link: settings.cta2_link, className: 'button button-secondary' },
  ].filter((button) => button.label)
  if (!buttons.length) return null

  return (
    <div className="actions">
      {buttons.map((button) => (
        <Link key={button.className} href={route(button.link, store)} className={button.className}>
          {button.label}
        </Link>
      ))}
    </div>
  )
}

const PORTRAIT = { width: 800, height: 1000 }
const WIDE = { width: 1440, height: 640 }

const size = (banner: Banner, art: 'desktop' | 'mobile', fallback: { width: number; height: number }) => ({
  width: Math.round(Number(banner.dimensions?.[art].width)) || fallback.width,
  height: Math.round(Number(banner.dimensions?.[art].height)) || fallback.height,
})

type ArtProps = { banner: Banner; store: Store; sizes: string; priority?: boolean; className?: string; link?: boolean; portrait?: boolean }

export function Art({ banner, store, sizes, priority = false, className, link = true, portrait = false }: ArtProps) {
  const common = { alt: banner.name, sizes, loading: priority ? 'eager' : 'lazy', fetchPriority: priority ? 'high' : undefined } as const
  const desktop = getImageProps({ ...common, src: banner.image_url, ...size(banner, 'desktop', portrait ? PORTRAIT : WIDE) }).props
  const mobile = banner.mobile_image_url && getImageProps({ ...common, src: banner.mobile_image_url, ...size(banner, 'mobile', PORTRAIT) }).props

  const picture = (
    <picture className={className}>
      {mobile && <source media="(max-width: 699px)" srcSet={mobile.srcSet ?? mobile.src} sizes={sizes} width={mobile.width} height={mobile.height} />}
      <img {...desktop} />
    </picture>
  )

  return link && banner.link ? <Link href={route(banner.link, store)}>{picture}</Link> : picture
}

const WAVE = (y: number, flip: boolean) => `M0 ${y}q25 ${flip ? 14 : -14} 50 0${' t50 0'.repeat(7)}V500H0z`

export function Postcard({ tone = 0 }: { tone?: number }) {
  return (
    <svg className="postcard" data-tone={tone % 3} viewBox="0 0 400 500" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <circle className="postcard-sun" cx="200" cy="300" r="104" />
      <circle className="postcard-halo" cx="200" cy="300" r="150" />
      <path className="postcard-spark" d="M78 92l7 18 18 7-18 7-7 18-7-18-18-7 18-7zM322 150l4 10 10 4-10 4-4 10-4-10-10-4 10-4zM300 62l3 7 7 3-7 3-3 7-3-7-7-3 7-3z" />
      {[318, 356, 394, 432, 470].map((y, index) => (
        <path key={y} className={`postcard-wave postcard-wave-${index + 1}`} d={WAVE(y, index % 2 === 1)} />
      ))}
    </svg>
  )
}

export function Initial({ name, tone = 0 }: { name: string; tone?: number }) {
  return (
    <span className="initial" data-tone={tone % 4} aria-hidden="true">
      {name.trim().slice(0, 1)}
    </span>
  )
}

export const cells = (line: string | null | undefined) =>
  String(line ?? '')
    .split(/[;|]/)
    .map((cell) => cell.trim())

export function SizeTable({ columns, rows, note }: { columns: string; rows: Settings[]; note?: string }) {
  const head = cells(columns).filter(Boolean)
  const body = rows.map((row) => cells(row.cells)).filter((row) => row.some(Boolean))
  if (!head.length || !body.length) return null

  return (
    <div className="size-table">
      <div className="size-scroll">
        <table>
          <thead>
            <tr>
              {head.map((cell) => (
                <th key={cell} scope="col">
                  {cell}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {body.map((row, index) => (
              <tr key={index}>
                {head.map((_, column) => (column ? <td key={column}>{row[column] || '–'}</td> : <th key={column} scope="row">{row[0]}</th>))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {note && <p className="note">{note}</p>}
    </div>
  )
}

type Paid = Prices & { installments?: { data?: { text?: string } } }

export function payment(prices: Paid) {
  if (prices.pix && prices.pix.discount_percent > 0 && prices.pix.price < prices.price) return { pix: brl(prices.pix.price), percent: prices.pix.discount_percent }
  const text = prices.installments?.data?.text
  return text ? { installments: text } : null
}

export function storeTerms(store: Store) {
  const pix = store.payment_methods.find((method) => method.type === 'pix')?.discount_percent ?? 0
  const installments = store.payment_methods.find((method) => method.type === 'credit_card')?.installments?.interest_free ?? 0
  return { pix, installments }
}

export function Saving({ product }: { product: ProductPage }) {
  const same = product.skus.every((sku) => sku.prices.data.price === product.skus[0]?.prices.data.price)
  const { price, price_sale, has_promotion, percent_discount } = product.prices
  if (!same || !has_promotion || price_sale <= price) return null

  return (
    <p className="product-saving">
      <Icon name="tag" />
      Você economiza <strong>{brl(price_sale - price)}</strong>
      {percent_discount >= 1 && <span className="product-off">−{Math.round(percent_discount)}%</span>}
    </p>
  )
}
